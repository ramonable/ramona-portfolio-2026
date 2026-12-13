// Project order here is the carousel order. Each slug also has a shareable URL.
const portfolio = {
  name: "Ramona Sartipi",
  title: "Product Designer",
  email: "sartipir@gmail.com",
  location: "Toronto, Canada",
  bio: [
    "I design tools for people building AI agents. I work with engineers to turn what we learn in interviews into prototypes.",
    "I studied computer science at York University. Now I teach design thinking and mentor emerging designers.",
  ],
  projects: [
    {
      slug: "conversation-builder",
      title: "Visual conversation builder",
      subtitle: "IBM watsonx Assistant · Product Design · 2023",
      hoverLabel: "Explore the builder",
      alt: "Illustration of a conversation map branching from a question about credit cards.",
      key: { number: "1,500+", label: "accounts opened the first conversation map" },
      problem:
        "Authors showed me two versions of the same conversation. They planned it in a flowchart, then built it in a list. Every edit meant updating both.",
      approach:
        "I led research and design for a map inside Assistant. We started with a read-only view. Authors could follow a branch, select a step and jump straight to it in the editor.",
      impact:
        "The visual builder became the default for enterprise users and cut agent build time by **about 20%**.",
      credit: {
        text: "Read the full case study",
        href: "https://ramonable.com/projects/visualization/",
      },
      screen: "assets/conversation-builder.webp",
      screenAlt:
        "The first map in Watson Assistant, with steps on the left and a branching flow on the right.",
    },
    {
      slug: "kafka-triggers",
      title: "Event-driven agents",
      subtitle: "IBM watsonx Orchestrate · Kafka · 2026",
      hoverLabel: "Try an event trigger",
      alt: "A payment event passes through a Kafka trigger to a support agent.",
      key: { number: "6 days", label: "from scope to a working prototype" },
      problem:
        "When a payment fails, the work starts with an event. Teams wanted an agent to respond as soon as it happened, without waiting for someone to start a chat.",
      approach:
        "I led design for Orchestrate’s first Confluent Kafka triggers. With engineering, I prototyped two ways to set one up. Builders could select a topic, filter the events and test the trigger.",
      impact:
        "At launch, enterprise customers used the triggers to start agents automatically when a matching event arrived.",
      credit: {
        text: "Read IBM’s release overview",
        href: "https://community.ibm.com/community/user/blogs/gustavo-villegas/2026/11/28/watsonx-orchestrate-news-a-technical-touchpoint-december-2026",
      },
      demo: "trigger",
    },
    {
      slug: "orchestrate-debugger",
      title: "Agent debugger",
      subtitle: "IBM watsonx Orchestrate · Agent Builder · 2026",
      hoverLabel: "Inspect an agent run",
      alt: "Illustration of an agent run next to an expanded timeline of the steps it took.",
      key: { number: "2 teams", label: "adopted the debugging design for client features" },
      problem:
        "An agent’s final answer gives few clues about how it got there. Builders needed to see which tools ran and where the first failure happened.",
      approach:
        "I led design for a debugger inside Agent Builder. In two rounds of testing, people found the failed step but had to leave to fix it. I proposed linking each failure to the relevant tool settings.",
      impact:
        "Builders can now trace an answer back to individual steps from the chat preview. The Agent Workbench and Observability teams adapted the design.",
      credit: {
        text: "See IBM’s debugging guide",
        href: "https://www.ibm.com/docs/en/watsonx/watson-orchestrate/base?topic=testing-debugging-your-agent",
      },
      screen: "assets/orchestrate-debugger.webp",
      screenAlt: "IBM’s public example showing the agent flow, execution timeline and variables.",
    },
    {
      slug: "assist-me",
      title: "Assist Me",
      subtitle: "IBM · In-product help · Product Design",
      hoverLabel: "Watch the walkthrough",
      alt: "An Assist Me tour points to the Assets tab in IBM Cloud Pak for Data and explains where to find data files and notebooks.",
      key: { number: "15+", label: "IBM products offer in-product guidance through Assist Me" },
      problem:
        "Finding help meant leaving a task and searching across documentation, tours and support pages. People had to work out which instructions applied to their screen.",
      approach:
        "I designed the Learn panel in Cognos Analytics, then co-designed Assist Me with Kevin Camelo. Opening a project changed the suggestions from getting started to project tours and articles about adding assets.",
      impact:
        "Three IBM products integrated the early version. Usage reached **1,495 clicks in a day**, and the panel later reached at least 15 products.",
      link: { label: "Try the interactive demo", href: "projects/assist-me/demo/index.html" },
      video: "assets/assist-me-motion.mp4",
      credit: {
        text: "Read IBM’s Assist Me overview",
        href: "https://www.carbondesignsystem.com/building-experiences/onboard/articles/tools-for-designing-onboarding-experiences#ibm-assist-me",
      },
    },
    {
      slug: "trace-navigation",
      title: "From conversation to trace",
      subtitle: "IBM watsonx Orchestrate · Observability · 2026",
      hoverLabel: "Try the shortcut",
      alt: "A conversation links directly to the execution trace for the same run.",
      key: { from: "From five clicks", to: "to one" },
      problem:
        "A support team could find the conversation with a bad answer. Getting to the record of what the agent actually did took five clicks.",
      approach:
        "I used feedback from IBM’s CIO team to redesign the route between Observability and Monitor. I put a direct link to the matching trace on the conversation itself.",
      impact:
        "The shipped shortcut takes one click. Teams can go straight from a reported issue to the steps behind it.",
      demo: "trace",
    },
    {
      slug: "agent-debugger",
      title: "Debugging in the chat preview",
      subtitle: "IBM watsonx Assistant · Lead UX Design",
      hoverLabel: "See the chat preview",
      alt: "An error in a card replacement conversation appears next to an Inspect action.",
      key: { from: "From a failed reply", to: "to the request behind it" },
      problem:
        "When a custom extension failed, a conversation author saw the error. A developer needed the request that caused it. The two often traded screenshots to piece the story together.",
      approach:
        "I explored a separate debug view, then moved the error to the step that triggered it. Authors see a short explanation first and can expand the request details when they need them.",
      impact:
        "Authors can share the failed step and its request together, giving developers the context to reproduce the issue.",
      credit: { text: "Read the full case study", href: "https://ramonable.com/projects/debugging/" },
      screen: "assets/agent-debugger.webp",
      screenAlt:
        "Chat preview prototype with a failed extension in step five and an Inspect action in the conversation.",
    },
    {
      slug: "shared-authoring",
      title: "Shared authoring navigation",
      subtitle: "IBM Watson Orchestrate · Information Architecture · 2023",
      hoverLabel: "Explore the navigation",
      alt: "An illustrative navigation sketch brings conversation design and automation into one authoring space.",
      key: { number: "4 teams", label: "agreed on a shared navigation structure in two weeks" },
      problem:
        "Watson Orchestrate was bringing Assistant and automation together. Authors needed to find both sets of tools in a single workspace.",
      approach:
        "I worked with product, platform and content teams to map the two experiences into one navigation structure. I also mentored a junior designer through the project.",
      impact:
        "We delivered the information architecture ahead of schedule, giving four teams a common structure for the release.",
    },
    {
      slug: "research-synthesis",
      title: "Research synthesis with IBM Bob",
      subtitle: "IBM Bob · Research tools · 2026",
      hoverLabel: "See the research workflow",
      alt: "Sample notes are grouped into recurring findings for the debugger design team.",
      key: { line: "Days saved in the first pilot" },
      problem:
        "After a round of usability tests, I had to compare notes across sessions to see where builders were getting stuck in the debugger.",
      approach:
        "I built a reusable skill in IBM Bob to pull together findings from my research sessions. I piloted it on the debugger study and worked with Client Engineering to share it internally.",
      impact:
        "The pilot cut days from synthesis. IBM researchers used the tool, and Client Engineering shared it through its internal marketplace.",
    },
    {
      slug: "cognos-tour",
      title: "A new tour for Cognos Analytics",
      subtitle: "IBM Cognos Analytics · Onboarding · 2020",
      hoverLabel: "Explore the product tour",
      alt: "A laptop with an example analytics dashboard and a guided tour of a chart.",
      key: { from: "From 48% to 8%", to: "tour exit rate for external visitors" },
      problem:
        "Almost half of external visitors left the public tour. It showed features in isolation and gave people little reason to keep exploring.",
      approach:
        "I interviewed sales and product leads to understand what visitors wanted to learn. I wrote a new story, designed the visuals and prototyped a guided path through the product.",
      impact:
        "After the redesign, page clicks from external visitors rose by **140%**. Other teams asked to use the tour as a template.",
    },
  ],
  resume: {
    summary:
      "I design tools for teams building AI agents at IBM. My work helps people map complex conversations, start agents from live events and trace a wrong answer back to the step that caused it.",
    experience: [
      {
        name: "IBM",
        when: "2019 – present",
        roles: [
          {
            title: "Advisory Designer",
            team: "watsonx Orchestrate",
            when: "Nov 2024 – present",
            points: [
              "Introduced and led the design of debugging in Agent Builder. **Two Orchestrate teams** adapted the design for client features.",
              "Led two rounds of usability testing. Builders found failed steps but had to leave the debugger to fix them. I proposed a direct link to the tool settings.",
              "Designed and shipped a shortcut from a conversation to its trace, cutting navigation from **five clicks to one**.",
              "Led design for Orchestrate’s first Confluent Kafka triggers. In **six days**, I prototyped setup with engineering. Enterprise customers used the triggers at launch to run agents from live events.",
              "Built an AI tool to synthesize research for the debugger. The pilot **saved days of analysis**, and Client Engineering shared the tool in its internal marketplace.",
            ],
          },
          {
            title: "Product Designer",
            team: "watsonx Assistant",
            when: "Mar 2021 – Nov 2024",
            points: [
              "Led design for a visual conversation builder after customers showed me the flowcharts they maintained outside Assistant. It became the default for enterprise users and cut agent build time by **about 20%**.",
              "Planned the rollout with product and engineering. **More than 1,500 accounts** opened the first release, a read-only map with links to the editor.",
              "Aligned four teams on shared navigation for Assistant and automation. Delivered the design in two weeks while mentoring a junior designer.",
            ],
          },
          {
            title: "Product Designer",
            team: "Cognos Analytics",
            when: "2019 – 2020",
            points: [
              "Led onboarding design and rewrote the public product tour. For external visitors, the exit rate fell **from 48% to 8%** and page clicks rose by **140%**.",
              "Designed the Learn panel to suggest help based on the current task. It evolved into Assist Me, which brought guidance and documentation to **15+ IBM products**.",
            ],
          },
        ],
      },
    ],
    side: [
      {
        head: "Education",
        items: [{ title: "York University", line: "BSc, Computer Science", small: ["2019"] }],
      },
      {
        head: "Recognition",
        items: [
          {
            title: "York University",
            line: {
              text: "Top 30 Alumni Under 30",
              href: "https://www.yorku.ca/alumniandfriends/yorks-2025-top-30-alumni-under-30/",
            },
            small: ["2025"],
          },
          { title: "iF Design Award", line: "IBM watsonx Orchestrate", small: ["Team award, 2025"] },
          { title: "IBM", line: "Outstanding Technical Achievement Award", small: ["2024"] },
        ],
      },
      {
        head: "Invention",
        items: [
          {
            title: "Creating and Managing Agents Based on Chat Conversations",
            line: {
              text: "US 2026/0361667 A1",
              href: "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260361667",
            },
            small: ["Co-inventor", "Published application"],
          },
        ],
      },
      {
        head: "Leadership",
        items: [
          {
            title: "University of Waterloo",
            line: "Started and co-led an IBM graduate capstone partnership.",
            small: [],
          },
          { title: "Grace Hopper Celebration", line: "Co-led a design thinking workshop.", small: [] },
          { title: "PyData Global", line: "Taught a workshop.", small: [] },
          {
            title: "IBM",
            line: "Co-presented a Cognos product update to over 300 developers.",
            small: [],
          },
        ],
      },
    ],
  },
};
portfolio.resume.name = portfolio.name;
portfolio.resume.contact = [
  portfolio.location,
  { text: portfolio.email, href: "mailto:" + portfolio.email },
  { text: "ramonable.com", href: "https://ramonable.com/" },
  { text: "LinkedIn", href: "https://www.linkedin.com/in/ramonable/" },
];
portfolio.projects.forEach((project) => {
  project.src = "assets/covers/" + project.slug + ".webp";
  project.cutout = true;
});
if (typeof module !== "undefined") module.exports = portfolio;
