export type AppStatus = "wishlist" | "applied" | "oa" | "interview" | "offer" | "rejected" | "ghosted";

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  salary?: string;
  location?: string;
  source?: string;
  appliedAt: string;
  cooldownUntil?: string;
  status: AppStatus;
  recruiter?: string;
  notes?: string;
  resumeId?: string;
  jobUrl?: string;
  description?: string;
}

export interface Resume {
  id: string;
  name: string;
  tag: string;
  atsScore: number;
  uploadedAt: string;
  version: number;
}

export interface Reminder {
  id: string;
  title: string;
  type: "followup" | "interview" | "reapply";
  dueAt: string;
  applicationId?: string;
  done: boolean;
}

const companies = ["Vercel", "Linear", "Notion", "Stripe", "Figma", "Shopify", "Cloudflare", "Anthropic", "OpenAI", "Supabase", "Ramp", "Datadog", "Airbnb", "Discord", "Plaid"];
const roles = ["Software Engineer", "Frontend Engineer", "Full-Stack Engineer", "Backend Engineer", "Product Designer", "Platform Engineer", "ML Engineer"];
const sources = ["LinkedIn", "Indeed", "Naukri", "Wellfound", "Internshala", "Referral", "Company Site"];
const statuses: AppStatus[] = ["wishlist", "applied", "oa", "interview", "offer", "rejected", "ghosted"];

function rand<T>(a: T[]): T { return a[Math.floor(Math.random() * a.length)]; }

export const seedApplications = (): JobApplication[] =>
  Array.from({ length: 28 }).map((_, i) => {
    const status = i < 3 ? "offer" : i < 8 ? "interview" : i < 14 ? "oa" : i < 22 ? "applied" : "wishlist";
    const date = new Date(Date.now() - i * 86400000 * 2);
    return {
      id: `app_${i + 1}`,
      company: rand(companies),
      role: rand(roles),
      salary: `$${120 + Math.floor(Math.random() * 80)}k`,
      location: rand(["Remote", "San Francisco", "New York", "Bangalore", "Berlin"]),
      source: rand(sources),
      appliedAt: date.toISOString(),
      status,
      recruiter: rand(["Alex Chen", "Priya Shah", "Maria Lopez", "Tom Becker"]),
      notes: "Reached out on LinkedIn. Waiting on recruiter response.",
      jobUrl: "https://example.com/job",
      description: "Build scalable systems and ship product to millions of users.",
    } as JobApplication;
  });

export const seedResumes = (): Resume[] => [
  { id: "r1", name: "Resume_Frontend_v3.pdf", tag: "Frontend", atsScore: 87, uploadedAt: new Date().toISOString(), version: 3 },
  { id: "r2", name: "Resume_FullStack_v2.pdf", tag: "Full-Stack", atsScore: 82, uploadedAt: new Date().toISOString(), version: 2 },
  { id: "r3", name: "Resume_Backend_v1.pdf", tag: "Backend", atsScore: 76, uploadedAt: new Date().toISOString(), version: 1 },
];

export const seedReminders = (): Reminder[] => [
  { id: "rm1", title: "Follow up with Vercel recruiter", type: "followup", dueAt: new Date(Date.now() + 86400000).toISOString(), done: false },
  { id: "rm2", title: "Linear technical interview", type: "interview", dueAt: new Date(Date.now() + 3 * 86400000).toISOString(), done: false },
  { id: "rm3", title: "Reapply to Stripe (cooldown over)", type: "reapply", dueAt: new Date(Date.now() + 7 * 86400000).toISOString(), done: false },
];
