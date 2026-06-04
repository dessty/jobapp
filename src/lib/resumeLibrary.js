// src/lib/resumeLibrary.js
export const LIB = {
  contact: {
    name: "STEVE DELOR",
    phone: "551-228-3348",
    email: "st.delor@gmail.com",
    location: "Hoboken, NJ",
    linkedin: "LinkedIn",
  },

  jobTypes: ["Generic", "Frontend / Fullstack", "AI-Driven / ML", "Design Engineer", "Startup / CTO"],

  headline: {
    "Generic": "AI-DRIVEN SENIOR SOFTWARE ENGINEER",
    "Frontend / Fullstack": "SENIOR FRONTEND ENGINEER & AI LEAD",
    "AI-Driven / ML": "AI-DRIVEN SENIOR SOFTWARE ENGINEER",
    "Design Engineer": "AI-DRIVEN SENIOR FRONTEND ENGINEER | DESIGN ENGINEER",
    "Startup / CTO": "CO-FOUNDER & SENIOR SOFTWARE ENGINEER",
  },

  summary: {
    "Generic": "Senior Frontend Engineer and AI Enablement Lead with 15+ years shipping production web applications at scale — from an 80K-user startup to Mailchimp.com (millions of visitors). Deep expertise in TypeScript, React, and Next.js. Led LLM-assisted development adoption across a ~30-person org, enabling ~2× gains in developer velocity.",
    "Frontend / Fullstack": "Senior Frontend Engineer with 15+ years shipping production React/Next.js/TypeScript apps at scale. Deep expertise in high-traffic marketing sites, reusable component systems, A/B experimentation, and web performance (Core Web Vitals). Comfortable building from the ground up at the intersection of design, product, and engineering.",
    "AI-Driven / ML": "Senior Frontend Engineer and AI Enablement Lead with 15+ years shipping production web apps at scale. Built LLM-powered systems, led agentic tooling adoption across a ~30-person org enabling ~2× velocity gains, and architected MCP integrations for internal automation. Deep expertise in React, Next.js, TypeScript, Python, and DynamoDB.",
    "Design Engineer": "Senior Frontend Engineer and Design Engineer with 15+ years shipping production web experiences at scale. Deep expertise in React, Next.js, TypeScript, and headless CMS platforms (Contentful). Passionate about UI/UX — with hands-on experience designing and coding interfaces from scratch, building design systems, and producing visual and motion content.",
    "Startup / CTO": "Co-founder, CTO, and senior engineer with 15+ years building products from zero to scale. Raised $1.5M+, built and shipped the first versions of web and mobile apps, and led technical strategy across startups and Fortune 500 firms. Deep expertise in React, TypeScript, Python, and AWS.",
  },

  skills: {
    "Generic": ["JS/TS (ES6+)", "React / Angular", "Node.js", "Application Architecture", "Web Performance (Core Web Vitals)", "Cursor AI & Claude Code", "MCP Integrations", "Cypress / Jest", "Experimentation & A/B Testing", "CI/CD (Jenkins, Kubernetes)", "AWS Cloud", "UX/UI Design Principles"],
    "Frontend / Fullstack": ["TypeScript / JavaScript (ES6+)", "React / Next.js / Angular", "Webpack/RSPack Optimization", "Web Performance (Core Web Vitals)", "Cursor AI & Claude Code", "Cypress / Jest (E2E + Unit)", "Experimentation & A/B Testing", "CI/CD (Jenkins, Kubernetes)", "AWS Cloud"],
    "AI-Driven / ML": ["TypeScript / JavaScript (ES6+)", "React / Next.js", "Python", "Cursor AI & Claude Code", "LLM Systems", "Agentic Tooling", "MCP Integrations", "Application Architecture", "Webpack/RSPack Optimization", "Cypress / Jest", "CI/CD", "AWS Cloud"],
    "Design Engineer": ["React / Next.js / Angular", "Headless CMS (Contentful)", "Figma / Photoshop / Illustrator", "Design Systems (Carbon / Material)", "Web Performance (Core Web Vitals)", "Cursor AI & Claude Code", "MCP Integrations", "Cypress / Jest", "Experimentation & A/B Testing", "AWS Cloud"],
    "Startup / CTO": ["TypeScript / JavaScript", "React / Next.js", "Python / Django", "Cursor AI & Claude Code", "Agentic Tooling", "AWS / GCP", "CI/CD", "Docker / Kubernetes", "A/B Testing", "Growth / Retention", "UX/UI Design", "Figma"],
  },

  mailchimpBullets: {
    "Generic": [
      "Senior engineer and AI lead across the Mailchimp.com dotcom and in-app teams, shipping marketing surfaces, customer-facing dashboards, and internal developer tooling for millions of visitors.",
      "Built an LLM-powered insights dashboard transforming ~3,000 monthly prospect conversations into executive-ready insights for Product, UX, and GTM stakeholders.",
      "Built an internal experiment management dashboard enabling engineers to toggle feature flags, orchestrate A/B experiments, and update geo-targeting cookies — replacing manual config file edits.",
      "Migrated a legacy customer-facing social analytics app from Dojo to React, enabling customers to monitor Facebook and Instagram post performance within Mailchimp's reporting suite.",
      "Co-authored an internal AI tooling CLI (rules/skills/agents/MCP integrations) to automate recurring engineering workflows including ticket and PR automation.",
      "Trained and mentored a ~30-person org on LLM-assisted development using Claude Code and Cursor AI, enabling ~2× gains in developer velocity.",
    ],
    "Frontend / Fullstack": [
      "Senior frontend engineer shipping marketing acquisition surfaces, customer-facing dashboards, and internal tooling for millions of Mailchimp.com visitors, with a focus on Core Web Vitals (LCP/INP/CLS).",
      "Led 3 engineers to build a React/Python LLM insights dashboard; migrated data pipeline from Splunk to DynamoDB to surface intent and CTA patterns.",
      "Built a React/Next.js experiment management dashboard enabling feature flag toggles, parallel A/B test orchestration, and geo-targeting cookie management for internationalized experiments.",
      "Migrated a legacy Dojo social analytics app to React; enabled real-time Facebook/Instagram post performance monitoring for Mailchimp customers.",
      "Co-authored an internal AI tooling CLI to automate engineering workflows (ticket/PR automation) and standardize best practices across the team.",
      "Trained a ~30-person engineering org on Claude Code and Cursor AI; optimized Webpack/Rspack bundling and built an agentic bundle-analysis PR workflow to prevent performance regressions.",
    ],
    "AI-Driven / ML": [
      "AI lead and senior engineer driving LLM-enabled systems, agentic tooling, and developer automation across the Mailchimp.com dotcom and in-app engineering org.",
      "Led 3 engineers to ship an LLM-powered chatbot insights dashboard transforming ~3,000 monthly conversations into actionable signals; built Python analysis pipeline + React UI on DynamoDB.",
      "Built an internal React/Next.js experiment management dashboard for feature flags, A/B test orchestration, UI state testing, and geo-targeting cookie management.",
      "Migrated a legacy Dojo analytics app to React as part of a broader platform modernization effort.",
      "Co-authored our org's internal AI tooling CLI (rules/skills/agents/MCP integrations); built a Contentful CMS MCP server used by Mailchimp marketing and engineering teams.",
      "Trained and upskilled a ~30-person org on Claude Code and Cursor AI, enabling ~2× developer velocity; built an agentic bundle-analysis system in the PR workflow to prevent performance regressions.",
    ],
    "Design Engineer": [
      "Senior frontend and design engineer shipping high-traffic marketing surfaces and customer-facing dashboards; owned headless CMS architecture and design system integration.",
      "Led 3 engineers to build a React-based LLM insights dashboard with data visualization components surfacing intent, topic, and CTA patterns for executive stakeholders.",
      "Built a Next.js experiment management dashboard with clean UI for feature flag management, A/B testing controls, and geo-targeting configuration.",
      "Migrated a legacy social analytics app from Dojo to React, redesigning the reporting UI and integrating Facebook/Instagram performance data.",
      "Built a Contentful CMS MCP server enabling AI-assisted content operations for Mailchimp Marketing and Engineering teams.",
      "Trained a ~30-person org on AI-assisted development; built an agentic bundle-analysis tool in the PR workflow to enforce Core Web Vitals standards.",
    ],
    "Startup / CTO": [
      "Senior engineer and AI lead shipping production-grade products end-to-end across marketing, analytics, and internal tooling.",
      "Led end-to-end development of an LLM-powered insights product; owned architecture, data pipeline (Splunk → DynamoDB), backend (Python), and React UI.",
      "Built an internal tooling dashboard in React/Next.js replacing manual config file edits across the engineering org — measurably reducing deployment risk.",
      "Owned full migration of legacy Dojo analytics app to React — scoped, architected, and shipped end-to-end.",
      "Co-authored an internal AI tooling CLI and MCP integration layer, automating recurring engineering workflows and standardizing practices across a ~30-person org.",
      "Mentored and upskilled a ~30-person engineering org on AI-assisted development — enabling measurable velocity gains without sacrificing code quality.",
    ],
  },

  ibmBullets: {
    "Generic": [
      "Designed and implemented UX/UI for two NaaS/SaaS applications, owning the full experience from wireframe to production Angular component, leveraging IBM's Carbon Design System.",
      "Built a Node.js/Express REST API and Angular 14 frontend POC in under 25 days, demoed to 15 stakeholders to validate a network application for 20K+ customers.",
      "Authored a reusable dynamic form Angular module deployed across 50+ app pages — saving 100+ hours of quarterly development effort.",
      "Increased Angular application test coverage from 50% to 90% with 300+ automated E2E and unit tests using Cypress, Jasmine, and Jest.",
      "Built a reporting microservice enabling customers to monitor network traffic, run diagnostics, and generate reports; developed 2D/3D D3.js visualizations that helped reduce cloud costs by 15%.",
    ],
    "Frontend / Fullstack": [
      "Contributed UX/UI design across two NaaS/SaaS apps using IBM's Carbon Design System.",
      "Built a Node.js/Express + Angular 14 POC in under 25 days; demoed to 15 stakeholders, validating a network product for 20K+ customers.",
      "Authored a reusable dynamic form Angular module deployed across 50+ pages, saving 100+ hours of quarterly development effort.",
      "Increased Angular test coverage from 50% to 90% by implementing 300+ E2E and unit tests using Cypress, Jasmine, and Jest.",
      "Built a reporting microservice with 2D/3D D3.js visualizations enabling customers to monitor network traffic and reduce cloud service costs by 15%.",
    ],
    "AI-Driven / ML": [
      "Contributed UX/UI design using IBM's Carbon Design System across two large-scale NaaS/SaaS apps.",
      "Built a full-stack POC (Node.js/Express + Angular 14) in under 25 days, demoed to 15 stakeholders.",
      "Authored a reusable dynamic form Angular module deployed across 50+ application pages, saving 100+ hours of quarterly development effort.",
      "Increased Angular test coverage from 50% to 90% implementing 300+ automated E2E and unit tests.",
      "Built a reporting microservice and D3.js visualization layer; enabled cloud cost reductions of 15% through customer-facing analytics.",
    ],
    "Design Engineer": [
      "Designed and implemented UX/UI for two internal NaaS/SaaS applications, owning the full experience from wireframe to production-ready Angular component, leveraging IBM's Carbon Design System.",
      "Built a Node.js/Express REST API and Angular 14 frontend POC in under 25 days, demoed to 15 stakeholders.",
      "Authored a reusable dynamic form Angular module deployed across 50+ pages; a developer-configurable component reducing quarterly dev effort by 100+ hours.",
      "Increased Angular test coverage from 50% to 90% with 300+ automated tests (Cypress, Jasmine, Jest).",
      "Designed and built a reporting microservice with 2D/3D D3.js data visualizations; helped application owners reduce cloud costs by 15%.",
    ],
    "Startup / CTO": [
      "Led UX/UI design from wireframe to production for two SaaS products serving 30,000+ users.",
      "Built and demoed a full-stack POC to 15 stakeholders in under 25 days — validated a product concept for 20K+ customers.",
      "Built a configurable Angular form module reused across 50+ pages — saved 100+ hours of quarterly development effort.",
      "Scaled automated test coverage from 50% to 90%, implementing 300+ E2E and unit tests.",
      "Built a customer-facing reporting microservice with D3.js visualizations; contributed to 15% reduction in cloud service costs.",
    ],
  },
};

export function buildResumeText(c, company, role) {
  if (!c) return "";
  return `${LIB.contact.name}
${LIB.contact.phone} | ${LIB.contact.email} | ${LIB.contact.location} | ${LIB.contact.linkedin}

${c.headline}

${c.summary}

KEY SKILLS
${c.skills.map((s) => `✓ ${s}`).join("   ")}

PROFESSIONAL EXPERIENCE

AI Lead, Senior Software Engineer | Intuit Mailchimp | NY, NY | June 2023 – June 2026
${c.mailchimpBullets.map((b) => `● ${b}`).join("\n")}

Tech Lead, Senior Front-end Engineer | IBM | NY, NY | May 2016 – May 2023
${c.ibmBullets.map((b) => `● ${b}`).join("\n")}

Co-founder & CTO | Wheeli | NY, NY | Sep 2013 – May 2016
● Built the first web and mobile app versions (Python/Django/Appcelerator), closing an initial $1M seed round.
● Improved platform retention by 35%+ through data analysis, A/B testing, and marketing campaign optimization.
● Managed AWS/GCP cloud infrastructure to support 1,000+ simultaneous active users.

Full Stack Developer | Societe Generale | NY, NY | Aug 2013 – Feb 2015
● Migrated global asset management web applications from .NET/C# to PHP; served as Oracle Database administrator.

Full Stack Developer | Dassault Systemes | NY, NY | Sep 2009 – Aug 2013
● Developed websites and features in PHP, JavaScript, and Typo3; led staff training and dev-to-production deployments.

EDUCATION
M.S. Management Information Systems | Stevens Institute of Technology, Hoboken, NJ | 2015–2016
M.S. Software Engineering | EPITA, Paris, France | 2010–2013
B.S. Mathematics & Computer Sciences | EFREI, Paris, France | 2009–2010

TECHNICAL SKILLS
Languages: JavaScript (ES6), TypeScript, Python, HTML/CSS, PHP
Frameworks: Angular, React, Next.js, Node.js, Express.js, Django, SASS/SCSS
Infrastructure / DevOps: Docker, Kubernetes, AWS, NX, Jenkins, Apache, Nginx
Dev / Testing: Bash, Git, Cypress, Jasmine, Jest, Webpack, RSPack
Databases: MySQL, PostgreSQL, MongoDB, Redis, DynamoDB
AI / Agentic: Claude Code, Cursor AI, MCP Integrations`;
}

export function buildCoverLetterText(cl, company, role) {
  if (!cl) return "";
  return `${LIB.contact.name}
${LIB.contact.email} | ${LIB.contact.phone}

Re: ${role} at ${company}

${cl.hook}

${cl.body}

${cl.fit}

${cl.close}`;
}

export function buildQAText(qa, company, role) {
  if (!qa?.length) return "";
  return `CUSTOM QUESTIONS — ${role} at ${company}\n\n${qa
    .map((item, i) => `Q${i + 1}: ${item.question}\n\nA: ${item.answer}`)
    .join("\n\n---\n\n")}`;
}

export function buildPrompt({ company, role, jd, needsCoverLetter, needsQuestions, questions, lib }) {
  const activeQs = needsQuestions ? questions.filter((q) => q.trim()) : [];
  return `You are a senior tech recruiter. Tailor Steve Delor's resume for this specific job.

COMPANY: ${company}
ROLE: ${role}
NEEDS COVER LETTER: ${needsCoverLetter}
CUSTOM QUESTIONS: ${activeQs.length > 0 ? activeQs.map((q, i) => `Q${i + 1}: ${q}`).join("\n") : "none"}

JOB DESCRIPTION:
${jd}

STEVE'S LIBRARY:
${JSON.stringify(
  {
    headline: lib.headline,
    summary: lib.summary,
    skills: lib.skills,
    mailchimpBullets: lib.mailchimpBullets,
    ibmBullets: lib.ibmBullets,
  },
  null,
  2
)}

Instructions:
1. Pick the best jobType from: Generic, Frontend / Fullstack, AI-Driven / ML, Design Engineer, Startup / CTO
2. Calculate matchScore 0-100 based on how well Steve's profile fits this JD
3. Write a 2-sentence matchRationale
4. List top 5 JD keywords Steve should emphasize
5. Tailor headline, summary, pick/refine bullets for this specific role
6. ${needsCoverLetter ? "Generate a tailored cover letter with hook, body, fit, close sections" : "Set coverLetter to null"}
7. ${activeQs.length > 0 ? "Answer each custom question as Steve would (2-4 sentences, specific and impactful)" : "Set qaAnswers to null"}

Respond ONLY with valid JSON, no markdown fences:
{
  "jobType": "...",
  "matchScore": 82,
  "matchRationale": "...",
  "topKeywords": ["k1","k2","k3","k4","k5"],
  "headline": "...",
  "summary": "...",
  "skills": ["s1","s2","s3","s4","s5","s6","s7","s8","s9"],
  "mailchimpBullets": ["b1","b2","b3","b4","b5","b6"],
  "ibmBullets": ["b1","b2","b3","b4","b5"],
  "coverLetter": ${needsCoverLetter ? '{"hook":"...","body":"...","fit":"...","close":"..."}' : "null"},
  "qaAnswers": ${activeQs.length > 0 ? `[${activeQs.map((_, i) => `{"question":"${activeQs[i]}","answer":"..."}`).join(",")}]` : "null"}
}`;
}
