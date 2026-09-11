import content from "./portfolio.content.json";

export interface ProjectMetric { value: string; label: string; }
export interface Project {
  id: string; title: string; blurb: string; description: string;
  github?: string; liveUrl?: string; year: string;
  category: "ai" | "ml" | "tool" | "game";
  tags: string[]; metrics?: ProjectMetric[]; highlights?: string[];
  ownership: string; model: string; priority: number;
}
export interface Experience {
  id: string; title: string; company: string; product: string;
  location?: string; startDate: string; endDate: string; duration: string;
  headline: string; description: string[]; teamNote?: string;
  skills?: string[]; art: string;
  subRoles?: { title: string; startDate: string; endDate: string; duration: string }[];
}
export interface Award { id: string; title: string; type: 'award' | 'certificate'; issuer?: string; date?: string; description?: string; }

/** Public facts use the September 5 corrections plus September 10 Seagulls record.
 * No historical estimates, hypothetical worksheet numbers, or internal audit findings.
 * JSON is also the input to the reproducible résumé generator.
 */
export const profile = content.profile;
export const projects: Project[] = content.projects as Project[];
export const experiences: Experience[] = content.experiences;
// Unverified exam/certification status is not promoted to a public credential.
export const awards: Award[] = [];
export const chatbotKnowledge = {
  summary: `${profile.name}. ${profile.tagline} ${profile.citizenship}, based in ${profile.location}.`,
  skills: profile.skillCategories.map(c => `${c.category}: ${c.items.join(', ')}`).join('\n'),
  projects: projects.map(p => `${p.title} (${p.ownership}): ${p.description} ${p.highlights?.join(' ') ?? ''}`).join('\n'),
  experience: experiences.map(e => `${e.title}, ${e.company}, ${e.startDate}–${e.endDate}: ${e.description.join(' ')} ${e.teamNote ?? ''}`).join('\n'),
  contact: `${profile.email}\n${profile.linkedin}\n${profile.github}\n${profile.availability}`,
  education: `${profile.university}: ${profile.degree}. ${profile.graduation}.`,
};
export const suggestedPrompts = ["What has Sahil built?", "Tell me about his AI work", "How can I contact Sahil?"];
