// Rule-based stand-in for the Bedrock extractor, used when no AWS credentials are set.
// shortcut: keyword lists, not a model; set APP_AWS_* and BEDROCK_MODEL_ID for real extraction.

const TECH = ["React", "Next.js", "Node.js", "TypeScript", "JavaScript", "Python", "Go", "Rust", "Java", "MongoDB", "PostgreSQL", "MySQL", "Redis", "Docker", "Kubernetes", "AWS", "GCP", "Azure", "Terraform", "GraphQL", "REST", "Tailwind", "Three.js", "WebGL", "Express", "Django", "FastAPI", "Kafka", "Nginx", "Linux", "Git", "GitHub Actions", "Figma", "Playwright", "Jest", "Vite", "Webpack", "Socket.IO", "Prisma", "Supabase", "Firebase", "Stripe", "Elasticsearch", "S3", "Lambda", "Bedrock"];
const SKILLS: [string, RegExp][] = [
  ["Debugging", /\b(debug|fix(ed)?|bug|issue|crash|error)\b/i],
  ["Performance Optimization", /\b(optimi[sz]|perf(ormance)?|latency|faster|speed ?up|cache|caching)\b/i],
  ["System Design", /\b(architect|design(ed)? the|system design|scal(e|ing|able))\b/i],
  ["Code Review", /\b(review(ed)?|PR|pull request)\b/i],
  ["Testing", /\b(test(s|ed|ing)?|QA|coverage)\b/i],
  ["DevOps", /\b(deploy(ed|ment)?|CI|CD|pipeline|infra(structure)?)\b/i],
  ["Frontend Development", /\b(UI|frontend|component|page|css|layout)\b/i],
  ["Backend Development", /\b(API|endpoint|backend|server|database|schema|migration)\b/i],
  ["Mentoring", /\b(mentor(ed)?|onboard(ed)?|taught|paired)\b/i],
  ["Documentation", /\b(doc(s|umentation)?|README|wrote up)\b/i],
  ["Planning", /\b(plan(ned)?|roadmap|sprint|estimate)\b/i],
];
const CATEGORY: [string, RegExp][] = [
  ["Engineering", /\b(code|API|bug|deploy|server|database|refactor|build)\b/i],
  ["Design", /\b(design|figma|mockup|UX|UI)\b/i],
  ["Management", /\b(meeting|plan|roadmap|hiring|1:1|stakeholder)\b/i],
  ["Research", /\b(research|investigat|spike|explor)\b/i],
];

const uniq = (a: string[]) => [...new Set(a)];

export function extractLocally(raw: string) {
  const text = raw.trim();
  const technologies = TECH.filter((t) => new RegExp(`(^|[^\\w])${t.replace(/[.+]/g, "\\$&")}($|[^\\w])`, "i").test(text));
  const skills = SKILLS.filter(([, re]) => re.test(text)).map(([s]) => s);
  const category = CATEGORY.find(([, re]) => re.test(text))?.[0] || "General";

  // "on the Atlas project", "for Billing", "#payments"
  const projects = uniq([...text.matchAll(/\b(?:on|for|in) (?:the )?([A-Z][\w-]+)(?: (?:project|service|app|team))/g), ...text.matchAll(/#([\w-]+)/g)].map((m) => m[1]));
  // "with Priya", "paired with Sam and Lee"
  const collaborators = uniq([...text.matchAll(/\bwith ([A-Z][a-z]+)(?:(?:,| and) ([A-Z][a-z]+))?/g)].flatMap((m) => [m[1], m[2]]).filter(Boolean) as string[]);

  const hours = text.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hours?)\b/i);
  const effortHours = hours ? Number(hours[1]) : Math.min(8, Math.max(0.5, Math.round(text.split(/\s+/).length / 12) / 2));
  const hard = /\b(complex|tricky|hard|critical|outage|incident|migration|race condition|deadlock)\b/i.test(text);
  const difficulty = hard ? "Hard" : effortHours >= 3 || technologies.length >= 3 ? "Medium" : "Easy";
  const impactScore = Math.min(10, 3 + skills.length + (hard ? 2 : 0) + (/\b(prod(uction)?|customers?|users?|revenue|launch(ed)?|ship(ped)?)\b/i.test(text) ? 2 : 0));

  const first = text.split(/(?<=[.!?])\s/)[0];
  return {
    summary: first.length > 160 ? first.slice(0, 157) + "..." : first,
    category,
    skills: skills.length ? skills : ["General"],
    technologies,
    projects,
    collaborators,
    difficulty,
    effortHours,
    impactScore,
    tags: uniq([category, ...technologies, ...skills].map((t) => t.toLowerCase())).slice(0, 8),
  };
}
