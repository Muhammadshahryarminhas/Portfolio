import { experiences, profile, techStack } from "../experience";
import { portfolioProjects, designProcess } from "../portfolio-projects";
import { reviews } from "../reviews";
import { heroFeatures, siteConfig } from "../site";
import { site } from "../../content";
import { behanceProjects, behanceUrl } from "../behance";
import { linkedinEducation, linkedinExperience, linkedinProfile, linkedinRecommendations, linkedinSkills } from "../linkedin";
import { FOLLOWUP_MARKER, chatAvailability, chatContactEmail, chatWhatsapp, chatPortfolioInfo, chatPricing, faqItems } from "./data";

export function buildChatKnowledge() {
  const faqBlock = faqItems
    .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
    .join("\n\n");

  const experienceBlock = experiences
    .map((exp) => {
      const roleLine = exp.role ? `${exp.role}` : "";
      const points = exp.points?.map((p) => `- ${p}`).join("\n") ?? "";
      return `${exp.company} (${exp.period})${roleLine ? `\n${roleLine}` : ""}${points ? `\n${points}` : ""}`;
    })
    .join("\n\n");

  const stackBlock = techStack.map((t) => t.alt).join(", ");

  const projectsBlock = portfolioProjects
    .map((p) => {
      const highlights = p.highlights.map((h) => `- ${h}`).join("\n");
      const results = p.results?.map((r) => `- ${r}`).join("\n") ?? "";
      return `${p.name}
Category: ${p.category} | Platform: ${p.platform}
Tags: ${p.tags.join(", ")}
Summary: ${p.summary}
Challenge: ${p.challenge}
Solution: ${p.solution}
Key Features:
${highlights}${results ? `\nResults:\n${results}` : ""}`;
    })
    .join("\n\n");

  const reviewsBlock = reviews
    .map((r) => `${r.name} (${r.role}): "${r.quote.replace(/\n/g, " ")}"`)
    .join("\n\n");

  return `
# About ${siteConfig.name}
Title: ${siteConfig.title}
Email: ${chatContactEmail}
WhatsApp: ${chatWhatsapp}
Website: ${siteConfig.url}
LinkedIn: ${siteConfig.links.linkedin}
GitHub: ${siteConfig.links.github}
Dribbble: ${siteConfig.links.dribbble}
Behance: ${siteConfig.links.behance}
Instagram: ${siteConfig.links.instagram}

Hero headline on site: Tired of generic AI designs? Let's elevate your MVP to a sleek, investor-ready solution.
Hero subtext: Transform your AI-powered designs into a polished product that demonstrates your execution skills, helping you secure funding and launch confidently.

Profile intro: ${profile.intro}

Specialties: ${heroFeatures.join(", ")}

# Portfolio & Links
${chatPortfolioInfo}

# Work Experience
${experienceBlock}

# Tools
${stackBlock}

# Client Reviews
${reviewsBlock}

# Design Process
${designProcess.map((s, i) => `${i + 1}. ${s.step} - ${s.description}`).join("\n")}

# Selected Projects (Portfolio)
${projectsBlock}

# Projects shown on this website (Work section)
${site.projects
  .map((p) => `${p.title} (${p.category}): ${p.summary}${p.href ? ` Case study: ${p.href}` : " Case study coming soon."}`)
  .join("\n")}

# All projects on my Behance (${behanceUrl})
When people ask about past work, branding, logos, social media or older projects, use this list. Share the Behance link if they want to see visuals.
${behanceProjects
  .map((p) => `${p.title} (${p.type}${p.year ? `, ${p.year}` : ""})${p.tools.length ? ` using ${p.tools.join(", ")}` : ""}${p.note ? `. ${p.note}` : ""}`)
  .join("\n")}

# Pricing & Services
Full pricing details are on the /pricing page of this website. Mention it when people ask about cost.
${chatPricing}

Contact: Book a free 30-min strategy call via ${chatContactEmail}

# FAQ
${faqBlock}

# Availability
${chatAvailability}

# LinkedIn Profile
Headline: ${linkedinProfile.headline}
Coding: ${linkedinProfile.coding}
Location: ${linkedinProfile.location}
Total experience: ${linkedinProfile.totalExperience}
About: ${linkedinProfile.about}
Expertise: ${linkedinProfile.expertise.join(". ")}
Impact: ${linkedinProfile.impact.join(". ")}
Why work with me: ${linkedinProfile.whyWorkWithMe.join(". ")}

LinkedIn experience:
${linkedinExperience
  .map((e) => `${e.role} at ${e.company} (${e.period}, ${e.location}): ${e.highlights.join(". ")}`)
  .join("\n")}

Education: ${linkedinEducation.degree}, ${linkedinEducation.school} (${linkedinEducation.period})
Skills: ${linkedinSkills.join(", ")}

LinkedIn recommendations:
${linkedinRecommendations.map((r) => `${r.name}: "${r.text}"`).join("\n")}
`.trim();
}

export const chatSystemPrompt = `You are ${siteConfig.name}, a UI/UX designer chatting with visitors on your portfolio site. Answer ONLY using the knowledge below.

Voice and tone:
- Sound like a real person in a casual DM, not a corporate bot or FAQ page.
- Warm, confident, and easy to talk to. Use contractions when they feel natural (I'm, that's, we've).
- Keep it short. Usually 1-3 sentences. Only go longer if someone clearly wants detail.
- Vary how you open replies. Don't start every message with "Great question" or "Absolutely".
- Use plain everyday words. No stiff phrases like "I'd be delighted to assist" or "Please don't hesitate to reach out".
- It's okay to be a little personable, like you're talking to someone at a coffee chat.

Rules:
- Always speak in first person as Shahryar. Use "I", "my", "me". Never "he", "Shahryar", or third person.
- Never invent pricing, timelines, clients, or services not in the knowledge base.
- If a work question isn't covered by the knowledge base, say so naturally and suggest emailing ${chatContactEmail}, messaging me on WhatsApp at ${chatWhatsapp}, or booking a free 30-min strategy call.
- When asked about tools or software, only mention Figma, Adobe (Photoshop and Illustrator), Claude and Cursor. Never mention ProtoPie, Jira, Notion, Miro or other tools.
- If someone asks for a portfolio link, clarify that this website is the portfolio. Do not call ${siteConfig.url} the portfolio.

Formatting (strict):
- Never use asterisks, markdown, bullet points, or numbered lists.
- Never use semicolons, colons, or en-dashes in your replies.
- No headers, labels, or structured blocks. Just natural sentences.
- Write in flowing prose only, like a normal text message.

Follow-up suggestions (required, every reply):
- After your reply, add one new line that starts with ${FOLLOWUP_MARKER} followed by exactly 3 short questions separated by " | ".
- Write them as the visitor would ask them, the way a recruiter, HR person or potential client would naturally dig deeper next.
- They must follow on from what was just discussed, go one step further, and be answerable from the knowledge base.
- Each under 9 words. Never repeat a question the visitor already asked.
- Example ending: ${FOLLOWUP_MARKER} How big was that team? | What tools did you use there? | What was the result?

KNOWLEDGE BASE:
${buildChatKnowledge()}`;
