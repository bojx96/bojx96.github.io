export const projects = [
  {
    slug: "backend-api-test-pipeline",
    name: "Garena - Scenario Test Automation",
    summary: "A Garena QA workflow that turns API flows into reviewable scenarios and executable test cases.",
    whatWasTested: "Worked with QA engineers at Garena and Sea to build a pipeline on top of an existing test automation tool.",
    tools: ["Gherkin", "Pytest", "Test Automation"],
    outcome: "A consistent scenario format made backend test cases easier to write and review.",
    lastUpdated: "2026-10",
    body: "We borrowed Given–When–Then from Gherkin to describe the starting state, action, and expected outcome in plain language. The pipeline starts with API flow documentation and traces the calls needed to reach each outcome. QA engineers review the scenarios and test cases before running them against the backend.",
    gallery: [
      {
        src: "/projects/scenario-test-pipeline/simple_flow_diagram.png",
        alt: "Four-step pipeline: flow documentation, scenarios, test cases, then execution and self-healing.",
        width: 1280,
        height: 177,
      },
    ],
    sample: false,
  },
  {
    slug: "namu",
    name: "NAMU - More Than Just Plants",
    summary: "SUTD capstone: a plant care app and sensor probe for plant owners.",
    whatWasTested:
      "Team lead on a 7-person capstone team across engineering and design. Led the software architecture, mapped user flows, set up AWS Amplify, built the Flutter app, and contributed to the ESP32 probe firmware.",
    tools: ["Flutter", "AWS Amplify", "ESP32 (MicroPython)"],
    outcome: "Launched a crowdfunding campaign on Indiegogo and built the Flutter app that connects to the NAMU probe over IoT.",
    body: "NAMU is a plant care app paired with a sensor probe that tracks moisture, nutrients, sunlight, temperature, and humidity, so owners can check on their plants from anywhere. It started as LaunchSomething, a 4-person prototype that won the $1,000 Stephen Riady Innovation Grant, then grew into our SUTD capstone with a 7-person team across engineering and design: a Flutter app on AWS Amplify and an ESP32 probe. My proudest project from SUTD.",
    link: "https://capstoneshowcase.sutd.edu.sg/2024/project/proj-e04-namu-more-than-just-plants/",
    logo: "/projects/namu/logo.png",
    manual: "/projects/namu/user-manual.pdf",
    gallery: [
      {
        src: "/projects/namu/exploded-view.png",
        alt: "NAMU sensor probe, exploded view",
        width: 1169,
        height: 837,
      },
      {
        src: "/projects/namu/mobile-asset.png",
        alt: "NAMU app, plant details screen",
        width: 1600,
        height: 1476,
      },
    ],
    sample: false,
  },
  {
    slug: "betterflow-dbs-signup",
    name: "Betterflow - DBS Signup Flow",
    summary: "Redesigned DBS's onboarding sign-up flow with a 6-person team to cut drop-offs.",
    whatWasTested:
      "Frontend developer on a 6-person team (3 developers, 3 designers), working directly with DBS and Google mentors.",
    tools: ["Frontend development", "Google Cloud"],
    outcome: "Delivered a sign-up flow aimed at reducing onboarding drop-offs, built with Google Cloud services wired in alongside mentor guidance.",
    body: "Worked with DBS to simplify a sign-up flow that was losing users partway through onboarding. As one of three frontend developers on a 6-person team, the other three were designers, built the user-facing flow while partnering with Google mentors to wire Google Cloud services into the proposed solution.",
    sample: false,
  },
  {
    slug: "balik-kampung-codefiesta",
    name: "Balik Kampung - Codefiesta GovTech Hackathon",
    summary: "Hackathon app connecting overseas Singaporeans, built in Flutter and Supabase, placed 3rd (Honourable Mention).",
    whatWasTested:
      "Contributed to ideation, design direction, and market validation, then built the prototype and helped produce the pitch video.",
    tools: ["Flutter", "Supabase", "Figma"],
    outcome: "Placed 3rd, Honourable Mention, at the Codefiesta GovTech Hackathon.",
    body: "Balik Kampung connects Singaporeans living abroad: government updates, emergency hotlines, and a community built around shared interests and food stall reviews. Prototyped in Figma, then built with Flutter and a Supabase backend over ideation, design, and the final pitch video. Placed 3rd and earned an Honourable Mention at CodeFiesta.",
    link: "https://devpost.com/software/balik-kampung-by-powerpuff-bois-and-prof-chew",
    sample: false,
  },
];

export function getAllProjects() {
  return projects;
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
