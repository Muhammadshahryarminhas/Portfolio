// Everything listed on behance.net/shahryar-minhas/projects (read Dec 2026), newest first.
// Detailed write-ups for the big ones (ezVOLTz, Dents.co, Elite Studio, Graphy Agency, Leader Homes,
// Rideshare) live in portfolio-projects.ts — this file gives the chat the complete list.

export const behanceUrl = "https://www.behance.net/shahryar-minhas";

export type BehanceProject = {
  title: string;
  type: string;
  tools: string[];
  year?: number;
  note?: string;
};

export const behanceProjects: BehanceProject[] = [
  {
    title: "The Leader of Design",
    type: "Brand / visual design",
    tools: ["Photoshop", "Illustrator", "Figma"],
    year: 2025,
  },
  {
    title: "ezVOLTz — EV Navigation App",
    type: "Mobile app UI/UX case study",
    tools: ["Figma", "Photoshop", "Illustrator"],
    year: 2024,
    note:
      "Mobile app for managing EV chargers through professional managed services. Covers the journey from spotting the market gap to a platform connecting hardware, people, systems and data, with optimized user flows and real-time performance monitoring and analytics. Live on the App Store and Play Store.",
  },
  {
    title: "Dents.co — Mobile App UI/UX Case Study",
    type: "Mobile app UI/UX case study",
    tools: ["Figma"],
    year: 2024,
    note:
      "Makes dent-estimation services simple and stress-free. Full process from brainstorming to user flows and a clean, intuitive app experience.",
  },
  {
    title: "Elite Studio — Interior Design Studio",
    type: "Website design",
    tools: ["Figma"],
    year: 2024,
  },
  {
    title: "Logofolio V1 2022–2023 (Graphy Agency)",
    type: "Logo design collection",
    tools: ["Illustrator"],
    note: "A collection of logos designed under my studio, Graphy Agency.",
  },
  { title: "Graphy Agency", type: "Agency branding and website", tools: ["Photoshop", "Figma"] },
  { title: "Leader Homes", type: "Real estate branding", tools: ["Photoshop"], note: "Done with Exceed Edge." },
  { title: "Social Media Portfolio", type: "Social media design", tools: ["Photoshop", "Illustrator"] },
  { title: "Technology Website", type: "Website design", tools: ["Photoshop", "Figma"] },
  {
    title: "Rideshare Driver Network",
    type: "Website design",
    tools: ["Photoshop", "Figma"],
    year: 2022,
  },
  {
    title: "Graphic Design Portfolio",
    type: "Personal graphic design portfolio",
    tools: ["Photoshop", "Illustrator"],
  },
  { title: "Trend Emergence", type: "Branding", tools: ["Illustrator"] },
  { title: "Stay Young Clinic", type: "Ad landing page", tools: ["Photoshop"] },
  { title: "Positive Impact Tutoring", type: "Brand book", tools: ["Illustrator", "Photoshop"] },
  {
    title: "Growth Crazzy",
    type: "Landing page",
    tools: ["Photoshop"],
    note: "Landing page for a service that grows organic Instagram followers.",
  },
  {
    title: "Fanta new flavour can + post",
    type: "Packaging and poster concept (personal project)",
    tools: ["Photoshop", "Illustrator"],
  },
  { title: "Fiverr SEO gig thumbnails", type: "Thumbnail design", tools: ["Photoshop"] },
  { title: "Pronto Digital Agency", type: "Branding", tools: ["Illustrator", "Photoshop"] },
  { title: "Greenz Properties", type: "Brand identity", tools: ["Photoshop"] },
  {
    title: "Social Media Posts V2",
    type: "Social media design",
    tools: ["Photoshop", "Illustrator"],
    note: "Posts for clients like MavenUp Creatives, Greenz Properties, Read Solar and Ht Enova.",
  },
  { title: "Social Media Designs Part 1", type: "Social media design", tools: ["Photoshop", "Illustrator"] },
  { title: "President Solution", type: "Branding", tools: ["Illustrator"] },
  { title: "Safe Properties", type: "Real estate branding", tools: [] },
  { title: "Greene Property", type: "Real estate branding", tools: ["Illustrator", "Photoshop"] },
];
