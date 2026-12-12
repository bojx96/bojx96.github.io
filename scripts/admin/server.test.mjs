import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

test("crop saves preserve the file when data is incomplete or stale", async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), "portfolio-admin-test-"));
  for (const directory of ["scripts/admin", "data", "lib"]) {
    await mkdir(path.join(root, directory), { recursive: true });
  }
  const script = path.join(root, "scripts/admin/server.mjs");
  const positionsFile = path.join(root, "data/image-positions.json");
  const complete = {
    "/cafes/first.jpg": { x: 50, y: 50, zoom: 1 },
    "/cafes/second.jpg": { x: 50, y: 50, zoom: 1 },
  };
  const [first, second] = Object.keys(complete);
  const original = JSON.stringify(complete, null, 2) + "\n";
  await copyFile(new URL("./server.mjs", import.meta.url), script);
  await writeFile(positionsFile, original);
  await writeFile(path.join(root, "lib/cafes.js"), `export const cafes = ${JSON.stringify([
    { name: "Fixture", photos: [first, second] },
  ])};\n`);

  const child = spawn(process.execPath, [script], {
    env: { ...process.env, IMAGE_ADMIN_PORT: "0" },
    stdio: ["ignore", "pipe", "inherit"],
  });
  const exited = once(child, "exit");
  t.after(async () => {
    child.kill();
    await exited;
    await rm(root, { recursive: true, force: true });
  });

  const [output] = await Promise.race([
    once(child.stdout, "data", { signal: AbortSignal.timeout(5000) }),
    exited.then(([code]) => { throw new Error(`Image admin exited before listening (code ${code})`); }),
  ]);
  const baseUrl = output.toString().trim().replace("Image admin: ", "");
  const state = async () => {
    const response = await fetch(`${baseUrl}/api/state`);
    assert.equal(response.status, 200);
    return response.json();
  };
  const save = (positions, version) => fetch(`${baseUrl}/api/positions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Admin": "1", "If-Match": version },
    body: JSON.stringify(positions),
  });
  const { version } = await state();

  const incomplete = { ...complete };
  delete incomplete[second];
  assert.equal((await save(incomplete, version)).status, 400);
  assert.equal(await readFile(positionsFile, "utf8"), original);

  const changes = [
    { ...complete, [first]: { ...complete[first], x: 1 } },
    { ...complete, [second]: { ...complete[second], x: 2 } },
  ];
  const responses = await Promise.all(changes.map((change) => save(change, version)));
  assert.deepEqual(responses.map(({ status }) => status).sort(), [200, 412]);
  const winner = responses.findIndex(({ status }) => status === 200);
  assert.deepEqual(JSON.parse(await readFile(positionsFile, "utf8")), changes[winner]);

  const saved = await responses[winner].json();
  assert.equal((await state()).version, saved.version);
  const retry = { ...changes[winner], [first]: { ...changes[winner][first], y: 3 } };
  assert.equal((await save(retry, saved.version)).status, 200);
  assert.deepEqual(JSON.parse(await readFile(positionsFile, "utf8")), retry);
});
