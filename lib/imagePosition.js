import positions from "../data/image-positions.json";

// x/y place the image inside its frame (like object-position). zoom 1 = cover.
// Other zooms size the image from the frame's container units: below 1 shows more
// of the photo and leaves bars, above 1 crops tighter. ratio is the photo's width / height.
export function getImageStyle(src) {
  const pos = positions[src];
  if (!pos) return undefined;
  if (!pos.zoom || pos.zoom === 1 || !pos.ratio) {
    return { objectPosition: `${pos.x}% ${pos.y}%` };
  }
  return {
    "--w": `calc(${pos.zoom} * max(100cqw, ${pos.ratio} * 100cqh))`,
    position: "absolute",
    maxWidth: "none",
    width: "var(--w)",
    height: `calc(var(--w) / ${pos.ratio})`,
    left: `calc(${pos.x / 100} * (100cqw - var(--w)))`,
    top: `calc(${pos.y / 100} * (100cqh - var(--w) / ${pos.ratio}))`,
  };
}
