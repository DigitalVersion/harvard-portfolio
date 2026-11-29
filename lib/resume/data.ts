import type { ExperienceItem, ResumeData } from "./types";

const defaultResume: ResumeData = {
  personal: {
    name: "Nguyen Minh Phat",
    title: "Applied AI Systems Designer",
    email: "minhphat1@gmail.com",
    location: "Can Tho, Vietnam",
    github: "https://github.com/kanazawahere",
    linkedin: "https://www.linkedin.com/in/phat-nguyen-9b53365a",
    website: "https://hocvienai.help",
  },
  summary:
    "Applied AI systems designer and medical laboratory scientist with an MMedSc from Kanazawa University, Japan. Built a barcode-based PCR traceability workflow that scaled CDC Vinh Long from under 300 to about 4,000 samples a day and cut turnaround time by roughly 40%. Now leads the OpenELIS Vietnam laboratory information system pilot, serves as Vietnamese Language Coordinator for OpenELIS Global, and works on practical AI agents and public-sector and SMB AI adoption. Holds Anthropic's Claude Certified Architect credentials (Professional and Foundations, 2026).",
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "Master of Medical Sciences (MMedSc) — Environmental and Preventive Medicine / Public Health",
      location: "Kanazawa, Japan",
      graduationYear: "2020",
      startYear: "2018",
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy, Vietnam",
      degree: "Bachelor of Laboratory Science",
      location: "Can Tho, Vietnam",
      graduationYear: "2015",
      startYear: "2011",
    },
  ],
  experience: [
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Startup Department",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Support local startups and SMBs applying AI and digital technologies.",
        "Design practical AI training and implementation pathways for public-sector and business users.",
      ],
    },
    {
      company: "OpenELIS Vietnam",
      position: "Implementation Lead",
      location: "Dong Thap, Vietnam",
      startDate: "October 2026",
      endDate: "Present",
      achievements: [
        "Lead OpenELIS Vietnam, an MPL-2.0 fork of OpenELIS Global 2 (University of Washington DIGI) adapted for private laboratories in Vietnam. DIGI approved the name \"OpenELIS Vietnam\" in October 2026.",
        "Pilot site: Medilab (Dong Thap). The system has run in parallel with the lab's existing LIS since October 2026; the legacy LIS remains in use.",
        "Added a full Vietnamese interface, patient registration by scanning the QR code on the national ID card, bulk import of health-check groups from Excel, eGFR (CKD-EPI 2021), cross-test plausibility rules, and an AI-assisted overall review of results.",
        "Built an FHIR R4 connector for Vietnam's electronic health book (pending an integration account) and set up K37 Edge, an edge device that reads results from HORIBA H500, Roche cobas e411, Beckman AU680, and SQA-iO analyzers, currently in trial mode.",
      ],
    },
    {
      company: "ATP & Hoc Vien AI",
      position: "Founder / Applied AI Systems Designer",
      location: "Remote, Vietnam",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Built and operate hocvienai.help, an AI-LMS with an integrated chatbot and automated student management, in use by real paying customers.",
        "Built ATP (Agent Tactics Protocol), a framework/toolkit for deploying AI agents in real business operations.",
        "Designed multi-agent workflows connecting AI models with files, APIs, databases, web systems, and remote machines.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst (Personalization) / AI Contractor — Gemini-related projects",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language AI responses and personalization behavior against quality rubrics, task guidelines, and data-security requirements for a Google Gemini-related program.",
        "Worked 40 hours/week with PST timezone overlap.",
      ],
    },
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "2026",
      achievements: [
        "Designed a barcode-based specimen traceability system for PCR testing, scaling throughput from under 300 to about 4,000 samples a day (~13x).",
        "Reduced diagnostic turnaround time by roughly 40% through workflow redesign, plate layout optimization, and quality-assurance monitoring.",
        "Recognized in the Top 50 HIS-COVID Innovations 2021, a program supported by Vietnam's Ministry of Science and Technology.",
        "Ran immunoassay and PCR testing (hepatitis, toxocariasis, SARS-CoV-2) and intestinal-parasite microscopy; supported outbreak response; trained junior personnel.",
      ],
    },
  ],
  skills: [
    { category: "AI systems", items: ["Multi-agent orchestration", "MCP (Model Context Protocol)", "LLM evaluation", "RAG"] },
    { category: "Web", items: ["Next.js", "React", "TypeScript", "Three.js"] },
    { category: "Infra", items: ["Linux", "Docker", "Tailscale", "Vercel"] },
    { category: "Lab systems", items: ["PCR workflow design", "Barcode traceability", "Quality assurance"] },
  ],
  projects: [
    {
      title: "OpenELIS Global 2 (open-source contributor)",
      role: "Contributor; Vietnamese Language Coordinator (Transifex)",
      period: "October 2026 – Present",
      githubUrl: "https://github.com/DIGI-UW/OpenELIS-Global-2/pull/4724",
      achievements: [
        "Open-source contributor to OpenELIS Global 2 (University of Washington DIGI). PR #4724, a CI workflow that publishes multi-arch (amd64 + arm64) container images for the database, FHIR, and proxy services, was merged in October 2026.",
        "PR #4729, accent-insensitive patient name search, is open for review.",
        "Vietnamese Language Coordinator for OpenELIS Global on Transifex, invited by Casey Iiams-Hauser, Director of Product, OpenELIS Global (DIGI, University of Washington), in October 2026.",
      ],
    },
    {
      title: "Haven (open-source contributor)",
      role: "Regular contributor, #3 on GitHub's contribution graph",
      period: "July - August 2026",
      githubUrl: "https://github.com/GlassHaven/Haven/pull/535",
      achievements: [
        "Regular contributor to Haven, a 1,032-star open-source Android SSH/SFTP client, over the past month. Currently #3 contributor on the project's GitHub graph (12 commits, +4,314/-106).",
        "9 pull requests landed on main, via official merge or maintainer-applied git am with authorship preserved. Examples: porting a floating text input from ConnectBot (PR #439), fixing a silent-failure terminal bug the maintainer called \"clean work\" (PR #535), and adding test-retry to cut down flaky upstream tests (PR #475).",
        "One additional fix, for SSH session timeouts, is currently open for review (PR #537).",
      ],
    },
    {
      title: "hocvienai.help",
      role: "Founder / Full-stack",
      period: "2026 – Present",
      url: "https://hocvienai.help",
      achievements: [
        "AI-LMS with an integrated chatbot and automated student management, in active use by paying customers.",
      ],
    },
  ],
  codingProfiles: [
    { platform: "GitHub", username: "kanazawahere", url: "https://github.com/kanazawahere" },
    { platform: "GitHub", username: "DigitalVersion", url: "https://github.com/DigitalVersion" },
  ],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
  ],
  achievements: [
    "Vietnamese Language Coordinator, OpenELIS Global (Transifex), 2026 — invited by the Director of Product, OpenELIS Global (DIGI, University of Washington)",
    "Top 50 HIS-COVID Innovations 2021 — Vietnam Ministry of Science and Technology (Entry No. 9)",
    "First-author: Hara A., Nguyen M. Phat, et al. \"Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents.\" Obesity Science & Practice. 2021;8(2):199-207. doi:10.1002/osp4.560",
    "Co-author: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. \"Association between serum 25-hydroxyvitamin D concentrations and chronic pain: Effects of drinking habits.\" Journal of Pain Research. 2020;13:2987-2996. doi:10.2147/JPR.S277979",
  ],
};

// Tailored for US CDC/DGHP "Public Health Specialist (Laboratory)" HCMC
// (erajobs vacancy 76507). Same facts as defaultResume, re-ordered and
// re-emphasized for a public-health-laboratory reader: CDC lab experience
// first, preventive-medicine degree and publications forward, AI work framed
// as public-sector program design and data analysis.
const cdcLabResume: ResumeData = {
  ...defaultResume,
  personal: {
    ...defaultResume.personal,
    title: "Public Health Laboratory Specialist",
  },
  summary:
    "Public health laboratory specialist with five years inside Vietnam's Ministry of Health system at the provincial CDC level, and a Master of Medical Sciences in preventive medicine from Kanazawa University with two peer-reviewed publications. Designed the barcode-based PCR traceability system that scaled CDC Vinh Long from under 300 to about 4,000 samples a day during COVID-19. Now designs and delivers digital-transformation and training programs for public-sector agencies at the Vinh Long Department of Science and Technology.",
  experience: [
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist (Medical Laboratory Technologist, Grade III)",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "2026",
      achievements: [
        "Ran laboratory operations, reporting, and quality assurance within Vietnam's Ministry of Health provincial CDC system.",
        "Designed a barcode-based specimen traceability system for PCR testing, scaling throughput from under 300 to about 4,000 samples a day (~13x) during COVID-19; recognized in the Top 50 HIS-COVID Innovations 2021, a program supported by Vietnam's Ministry of Science and Technology.",
        "Cut diagnostic turnaround time by roughly 40% through workflow redesign, plate layout optimization, and quality-assurance monitoring during outbreak response.",
        "Ran immunoassay and PCR testing for provincial disease-control programs (hepatitis, toxocariasis, SARS-CoV-2) and intestinal-parasite microscopy, with additional work on hematology and biochemistry platforms.",
        "Took part in routine field epidemiology work: community outbreak investigations and field specimen collection for provincial surveillance.",
        "Trained junior laboratory personnel and, during COVID-19, frontline health workers on specimen collection.",
      ],
    },
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Digital Transformation Center",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Design and implement digital-transformation and AI programs for public-sector agencies and provincial government units.",
        "Build training curricula and deliver hands-on implementation support for government personnel.",
        "Evaluate implementation pathways and advise provincial units on applying new technology safely and effectively.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst (Personalization) — Gemini-related projects",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language AI outputs against quality rubrics, task guidelines, and data-security requirements for a Google Gemini-related program.",
        "Worked 40 hours/week in English with a US-based team across PST timezone overlap.",
      ],
    },
    {
      company: "ATP & Hoc Vien AI",
      position: "Founder / Applied AI Systems Designer",
      location: "Remote, Vietnam",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Built and operate hocvienai.help, an AI learning platform with automated student management, in use by paying customers.",
        "Designed data workflows connecting AI models with files, APIs, databases, and web systems.",
      ],
    },
  ],
  skills: [
    { category: "Lab systems", items: ["PCR workflow design", "Barcode traceability", "Quality assurance"] },
    { category: "Data analysis", items: ["Advanced spreadsheets", "Databases", "Workflow automation", "LLM evaluation"] },
    { category: "Program delivery", items: ["Training design", "Public-sector implementation", "Evaluation"] },
    { category: "Infra", items: ["Linux", "Docker", "Vercel"] },
  ],
  projects: [
    {
      title: "hocvienai.help",
      role: "Founder / Full-stack",
      period: "2026 – Present",
      url: "https://hocvienai.help",
      achievements: [
        "AI learning platform with an integrated chatbot and automated student management, in active use by paying customers.",
      ],
    },
  ],
};

// Tailored for Educato (YC S24) Full Stack Software Engineer — product-minded
// engineer who built and operates an AI exam-prep platform end to end, with
// LLM-evaluation background and public open-source shipped code. Lab/medical
// history compressed into one systems-flavored entry.
const educatoResume: ResumeData = {
  ...defaultResume,
  personal: {
    ...defaultResume.personal,
    title: "Full Stack Engineer — AI Learning Platforms",
  },
  summary:
    "Product-minded full-stack engineer who built and operates hocvienai.help, an AI exam-prep learning platform with paying customers: Next.js/TypeScript frontend, API and database layer, auth, and LLM features end to end. LLM evaluation experience from a Google Gemini-related program at Turing, and public open-source work as the #3 contributor on a 1,000+ star Android SSH client. Strong TypeScript/React with production Vue 3 experience.",
  experience: [
    {
      company: "ATP & Hoc Vien AI",
      position: "Founder / Full-stack Engineer",
      location: "Remote, Vietnam",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Built hocvienai.help, an AI exam-prep LMS, end to end with Next.js and TypeScript: courses, lessons, quizzes, flashcards, and media decks served to real paying customers in production.",
        "Integrated LLM features across the product: an embedded tutoring chatbot, AI-generated quizzes and flashcards by difficulty level, and an automated lesson media pipeline.",
        "Automated student management: enrollment, role-based access via admin sessions and magic links, and Discord community integration (one course = one role = one forum).",
        "Built multi-agent AI workflows connecting models with files, APIs, databases, and web systems; shipped a Vue 3 + Vite onboarding app to production on Cloudflare Pages.",
      ],
    },
    {
      company: "Haven (open source)",
      position: "Contributor — #3 on the project's contribution graph",
      location: "Remote",
      startDate: "July 2026",
      endDate: "August 2026",
      achievements: [
        "9 pull requests landed on main of a 1,032-star Android SSH/SFTP client (12 commits, +4,314/-106), including porting a floating text input from ConnectBot and fixing a silent-failure terminal bug the maintainer called \"clean work\".",
        "Added test-retry infrastructure to cut down flaky upstream tests; one further fix for SSH session timeouts open for review.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst (Personalization) — Gemini-related projects",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language LLM outputs against quality rubrics, task guidelines, and data-security requirements for a Google Gemini-related program.",
        "Worked 40 hours/week asynchronously with a US-based team across PST timezone overlap.",
      ],
    },
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Data Systems Specialist",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "2026",
      achievements: [
        "Designed and ran a barcode-based specimen traceability system for PCR testing, scaling throughput from under 300 to about 4,000 samples a day (~13x) and cutting turnaround time by roughly 40%; recognized in the Top 50 HIS-COVID Innovations 2021.",
      ],
    },
  ],
  skills: [
    { category: "Frontend", items: ["TypeScript", "React", "Next.js", "Vue 3", "Vite", "Three.js"] },
    { category: "Backend", items: ["Node.js", "API design", "SQL/Postgres", "Auth (sessions, magic links)"] },
    { category: "AI/LLM", items: ["LLM product features", "Multi-agent workflows", "LLM evaluation", "MCP (Model Context Protocol)"] },
    { category: "Infra", items: ["Linux", "Docker", "Vercel", "Cloudflare Pages", "Tailscale"] },
  ],
};

// Tailored for TikTok "Brand Partnership Manager – Healthcare" (HCMC, Business
// Development & Sales). Angle: healthcare commercial insider — 3 years selling
// diagnostics to labs/hospitals, 5 years inside the public health system,
// hospital data analysis (Power BI), and a paid AI-training product with real
// customers. Same facts as profile.md, re-ordered; no ad/media claims.
const tiktokHealthcareResume: ResumeData = {
  ...defaultResume,
  personal: {
    ...defaultResume.personal,
    title: "Healthcare Commercial & Data Professional",
  },
  education: defaultResume.education.map((e) =>
    e.degree === "Bachelor of Laboratory Science" ? { ...e, degree: "Bachelor of Medical Laboratory Science" } : e,
  ),
  summary:
    "Healthcare commercial and data professional combining three years of customer-facing B2B sales to clinical laboratories and hospitals with five years inside Vietnam's public health system at the provincial CDC level. Analyzes clinical and operational data (Power BI, hospital data) and has driven adoption of a new workflow across a provincial health system under pandemic pressure, working with health authorities and government officials. Currently operates a commercial AI education platform with paying customers and trains government and business users in English and Vietnamese.",
  experience: [
    {
      company: "Diagnostics distributors (multiple)",
      position: "Sales Representative — Laboratory Consumables & Diagnostics Equipment",
      location: "Mekong Delta, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Customer-facing B2B sales of laboratory consumables and diagnostics equipment to hospitals and clinical laboratories across the Mekong Delta.",
        "Built commercial relationships with clinical buyers, using technical insight gained while working in parallel as a part-time laboratory technician.",
      ],
    },
    {
      company: "Hoan My Cuu Long Hospital",
      position: "Data Analyst (within the 2015–2018 period)",
      location: "Can Tho, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Hospital data analysis and Power BI reporting for clinical and administrative management.",
      ],
    },
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "May 2026",
      achievements: [
        "Drove adoption of a new workflow across a provincial health system under pandemic pressure: designed and implemented a barcode-based specimen traceability system that scaled PCR throughput from under 300 to about 4,000 samples a day (~13x) and cut turnaround time by roughly 40%; recognized in the Top 50 HIS-COVID Innovations 2021 (Vietnam Ministry of Science and Technology).",
        "Maintains active working relationships with CDC Vinh Long and neighboring Mekong Delta CDCs — first-hand understanding of how public healthcare institutions evaluate, procure, and adopt new tools.",
        "Ran immunoassay and PCR testing (hepatitis, toxocariasis, SARS-CoV-2) and intestinal-parasite microscopy, plus hematology and biochemistry work; supported outbreak response; trained junior personnel.",
      ],
    },
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Startup Department — Innovation and Digital Transformation Center",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Design, implement, and teach digital-transformation and applied-AI training programs for government personnel — aligning stakeholders across provincial departments on technology adoption.",
        "Advise local startups and SMBs on applying AI to operations through the official provincial innovation hub (SIHUB).",
      ],
    },
    {
      company: "ATP & Hoc Vien AI",
      position: "Founder / Applied AI Systems Designer",
      location: "Remote, Vietnam",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Founded and operate hocvienai.help, a commercial AI learning platform with an integrated chatbot and automated student management, in use by real paying customers.",
        "Train business owners and teams on AI fluency using official Anthropic Academy content (1:1 VIP intensive, small group, on-site), and design multi-agent workflows to automate business operations.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst (Personalization) — Google Gemini-related program",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language AI responses and personalization behavior against quality rubrics, task guidelines, and data-security requirements.",
        "Worked 40 hours/week in English with a US-based team across PST timezone overlap.",
      ],
    },
  ],
  skills: [
    { category: "Commercial", items: ["B2B healthcare sales", "Client relationship management", "Stakeholder engagement", "Training & enablement"] },
    { category: "Data analysis", items: ["Power BI", "Advanced spreadsheets", "Databases", "LLM evaluation"] },
    { category: "Healthcare domain", items: ["Clinical laboratory diagnostics", "Public health system (provincial CDC)", "PCR workflow design"] },
    { category: "AI & web", items: ["Multi-agent orchestration", "MCP (Model Context Protocol)", "Next.js", "TypeScript"] },
  ],
  projects: [
    {
      title: "hocvienai.help",
      role: "Founder / Full-stack",
      period: "2026 – Present",
      url: "https://hocvienai.help",
      achievements: [
        "AI learning platform with an integrated chatbot and automated student management, in active use by paying customers.",
      ],
    },
  ],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Certificate of Completion — Google Cloud Gen AI Academy APAC 2026, Cohort 3 (Hack2Skill)",
  ],
};

// Tailored for Merck Healthcare "(Senior) Medical Advisor" (HCMC, Research &
// Science). Angle: scientist-communicator in public health — MMedSc Kanazawa,
// two peer-reviewed publications, five years of CDC diagnostics and epidemic
// response, scientific training/education, international research and team
// exposure. Sales 2015–2018 compressed to one customer-facing line. No pharma,
// medical-affairs, or KOL-management claims.
const merckMedicalAdvisorResume: ResumeData = {
  ...defaultResume,
  personal: {
    ...defaultResume.personal,
    title: "Medical Scientist · Public Health Diagnostics · Scientific Education",
  },
  summary:
    "Medical scientist and public health professional with a Master of Medical Sciences (MMedSc) from Kanazawa University, Japan, a Bachelor of Medical Laboratory Science, and over five years of diagnostic, research, and epidemic-response experience at a provincial CDC. Two peer-reviewed international publications in preventive medicine (first-author, Obesity Science & Practice 2021; co-author, Journal of Pain Research 2020). Fluent English communicator who designs and delivers technical training for government officials and professionals, and has worked within international research and US-based teams.",
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "Master of Medical Sciences (MMedSc) — Environmental and Preventive Medicine / Public Health",
      location: "Kanazawa, Japan",
      graduationYear: "2020",
      startYear: "2018",
      bullets: [
        "Took part in health check-up data collection for two peer-reviewed studies, working in an international academic research environment.",
        "First-author: Hara A., Nguyen M. Phat, et al. \"Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents.\" Obesity Science & Practice. 2021;8(2):199-207. doi:10.1002/osp4.560",
        "Co-author: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. \"Association between serum 25-hydroxyvitamin D concentrations and chronic pain: Effects of drinking habits.\" Journal of Pain Research. 2020;13:2987-2996. doi:10.2147/JPR.S277979",
      ],
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy, Vietnam",
      degree: "Bachelor of Medical Laboratory Science",
      location: "Can Tho, Vietnam",
      graduationYear: "2015",
      startYear: "2011",
    },
  ],
  experience: [
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "May 2026",
      achievements: [
        "Designed and implemented a barcode-based specimen traceability system for high-volume PCR testing, scaling throughput from under 300 to about 4,000 samples a day (~13x) and reducing turnaround time by roughly 40%; adopted across the provincial health system during the COVID-19 peak and recognized in the Top 50 HIS-COVID Innovations 2021 (Vietnam Ministry of Science and Technology).",
        "Ran immunoassay and PCR testing for provincial disease-control programs (hepatitis, toxocariasis, SARS-CoV-2) and intestinal-parasite microscopy, with additional work on hematology and biochemistry platforms; supported outbreak response and field specimen collection for provincial surveillance.",
        "Trained junior laboratory personnel on quality assurance; took part in community outbreak investigations; maintains active working relationships with CDC Vinh Long and neighboring Mekong Delta CDCs.",
      ],
    },
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Startup Department — Innovation and Digital Transformation Center",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Design, implement, and teach digital-transformation and applied-AI training programs for provincial government personnel, with scientific and technical accuracy for a non-specialist audience.",
        "Provide technical support to local startups and SMBs adopting digital and AI tools through the official provincial innovation hub (SIHUB).",
      ],
    },
    {
      company: "ATP & Hoc Vien AI",
      position: "Founder / Trainer — Applied AI Systems",
      location: "Remote, Vietnam",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Deliver structured technical education to business users using official Anthropic Academy content (1:1 VIP intensive, small group, on-site).",
        "Built and operate hocvienai.help, an AI learning platform with automated student management, in use by paying customers.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst (Personalization) — Google Gemini-related program",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language AI responses against quality rubrics, task guidelines, and data-security requirements.",
        "Worked 40 hours/week in English with a US-based team across PST timezone overlap.",
      ],
    },
    {
      company: "Diagnostics distributors (multiple) · Hoan My Cuu Long Hospital",
      position: "Diagnostics industry experience (customer-facing) · Hospital data analysis",
      location: "Mekong Delta, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Customer-facing sales of laboratory consumables and diagnostics equipment to clinical laboratories; part-time laboratory technician in parallel; hospital data analysis using Power BI at Hoan My Cuu Long Hospital.",
      ],
    },
  ],
  skills: [
    { category: "Scientific", items: ["Molecular & clinical diagnostics", "PCR workflow design", "Quality assurance", "Epidemiology fieldwork"] },
    { category: "Education & communication", items: ["Training design & delivery", "Scientific writing (peer-reviewed)", "Fluent English", "Stakeholder engagement (public sector)"] },
    { category: "Data & AI", items: ["Power BI", "LLM evaluation", "Workflow automation", "Databases"] },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Certificate of Completion — Google Cloud Gen AI Academy APAC 2026, Cohort 3 (Hack2Skill)",
  ],
  achievements: [
    "Top 50 HIS-COVID Innovations 2021 — Vietnam Ministry of Science and Technology (Entry No. 9)",
  ],
};

// Tailored for MIMS Pte Ltd "Medical & Society Engagement Manager" (HCMC).
// Angle: medical professional with an active Mekong Delta public-health
// network, education-program design/delivery, and a research background.
// Same profile.md facts; no CME / event-management / pharma claims.
const medicalEngagementResume: ResumeData = {
  ...merckMedicalAdvisorResume,
  personal: {
    ...defaultResume.personal,
    title: "Medical Scientist · Healthcare Education & Stakeholder Engagement",
  },
  summary:
    "Medical scientist and public health professional with a Master of Medical Sciences from Kanazawa University, Japan, two peer-reviewed publications, and an active working network across CDC Vinh Long and neighboring Mekong Delta CDCs. Designs and delivers training programs for provincial government personnel, business teams, and laboratory staff, and has driven adoption of a new barcode-based workflow across a provincial health system under pandemic pressure. Earlier customer-facing experience selling diagnostics to hospitals and clinical laboratories across the Mekong Delta.",
  experience: [
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "May 2026",
      achievements: [
        "Maintains active working relationships with CDC Vinh Long and neighboring Mekong Delta CDCs — a live channel into the region's preventive-health system; took part in community outbreak investigations and field specimen collection.",
        "Drove adoption of a new barcode-based specimen traceability workflow across the provincial health system under pandemic pressure: PCR throughput scaled from under 300 to about 4,000 samples a day (~13x), turnaround time cut by roughly 40%; recognized in the Top 50 HIS-COVID Innovations 2021 (Vietnam Ministry of Science and Technology).",
        "Ran immunoassay and PCR testing and intestinal-parasite microscopy for provincial disease-control programs, with additional work on hematology and biochemistry platforms; designed and delivered quality-assurance training for junior laboratory personnel.",
      ],
    },
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Startup Department — Innovation and Digital Transformation Center",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Design, implement, and teach digital-transformation and applied-AI training programs for provincial government officials, aligning stakeholders across public departments on technology adoption.",
        "Support local startups and SMBs adopting digital and AI tools through the official provincial innovation hub (SIHUB).",
      ],
    },
    {
      company: "ATP & Hoc Vien AI",
      position: "Founder / Trainer — Applied AI Systems",
      location: "Remote, Vietnam",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Deliver training programs to business owners and teams using official Anthropic Academy content (Claude 101, AI Fluency Framework, MCP, Multi-Agent Systems) in 1:1 intensive, small-group, and on-site formats.",
        "Founded and operate hocvienai.help, a learning platform with an integrated AI chatbot and automated student management, serving paying customers.",
      ],
    },
    {
      company: "Diagnostics distributors (multiple)",
      position: "Sales Representative — Laboratory Consumables & Diagnostics Equipment",
      location: "Mekong Delta, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Built commercial relationships with hospital and clinical laboratory customers across the Mekong Delta; used a medical laboratory background to understand buyer needs, while working in parallel as a part-time laboratory technician.",
        "Hospital data analysis using Power BI at Hoan My Cuu Long Hospital within the same period.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst (Personalization) — Google Gemini-related program",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language AI responses against quality rubrics and data-security requirements, working 40 hours/week in English with a US-based team across PST timezone overlap.",
      ],
    },
  ],
  skills: [
    { category: "Health-system engagement", items: ["Provincial CDC network (Mekong Delta)", "Public-sector stakeholder alignment", "Hospital & laboratory customer relationships"] },
    { category: "Education & communication", items: ["Training program design & delivery", "Scientific writing (peer-reviewed)", "Fluent English"] },
    { category: "Scientific", items: ["Molecular & clinical diagnostics", "PCR workflow design", "Quality assurance", "Epidemiology fieldwork"] },
    { category: "Data & AI", items: ["Power BI", "LLM evaluation", "Workflow automation"] },
  ],
};

// Tailored for Pacific Informatics (Zymo Research's Vietnam subsidiary)
// "Business Development Specialist / Bioinformatics Solution" (HCMC, Hybrid,
// Mid-Senior). The posting had no JD; tailored to the company's business:
// bioinformatics/NGS data-analysis services + Zymo kits/reagents sold to labs,
// hospitals, institutes, genomics companies. Angle: has been both the customer
// and the seller in the Vietnamese lab market — 2015–18 B2B diagnostics sales,
// 5 years as a daily kit/reagent user inside a CDC molecular lab who built the
// lab's own PCR data pipeline (~4,000 samples/day), plus Python/TypeScript/SQL
// and a first-author genetic-association paper. Prose via /nha-van (NotebookLM)
// + humanizer pass. No claims of selling bioinformatics/NGS products, NGS
// wet-lab, or oncology experience.
const bioinformaticsBdResume: ResumeData = {
  ...defaultResume,
  personal: {
    ...defaultResume.personal,
    title: "Bioinformatics & Diagnostics Business Development · Lab Scientist with Data Engineering Background",
  },
  summary:
    "Brings experience from both sides of the Vietnamese laboratory market: sold laboratory consumables and diagnostics equipment to hospitals and clinical labs across the Mekong Delta (2015–2018), then spent five years as a daily user of extraction kits and PCR reagents inside a provincial CDC molecular diagnostics lab. Built that lab's data pipeline — barcode traceability from collection to PCR result to provincial report, handling ~4,000 samples a day — and now works in Python, TypeScript, SQL, and AI systems, so can speak with both lab buyers and a bioinformatics team. Holds an MSc from Kanazawa University and a first-author genetic-association paper (β3-adrenergic receptor polymorphism), enough to hold a genomics conversation with scientists. Backed by an active network of CDC, hospital, and laboratory contacts across the Mekong Delta.",
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "Master of Medical Sciences (MMedSc) — Environmental and Preventive Medicine / Public Health",
      location: "Kanazawa, Japan",
      graduationYear: "2020",
      startYear: "2018",
      bullets: [
        "Coursework and research in English; field data collection and statistical analysis for two published epidemiological studies.",
        "First-author: Hara A., Nguyen M. Phat, et al. \"Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents.\" Obesity Science & Practice. 2021;8(2):199-207. doi:10.1002/osp4.560 (ADRB3 Trp64Arg genotyping, n=600, multivariable logistic regression)",
        "Co-author: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. \"Association between serum 25-hydroxyvitamin D concentrations and chronic pain: Effects of drinking habits.\" Journal of Pain Research. 2020;13:2987-2996. doi:10.2147/JPR.S277979",
      ],
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy, Vietnam",
      degree: "Bachelor of Medical Laboratory Science",
      location: "Can Tho, Vietnam",
      graduationYear: "2015",
      startYear: "2011",
    },
  ],
  experience: [
    {
      company: "Diagnostics distributors (multiple)",
      position: "Sales Representative — Laboratory Consumables & Diagnostics Equipment",
      location: "Mekong Delta, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Handled customer-facing B2B sales of laboratory consumables and diagnostics equipment to hospitals and clinical laboratories throughout the Mekong Delta.",
        "Built relationships with clinical buyers, including lab heads and hospital purchasing, using technical insight from parallel part-time work as a laboratory technician to understand how labs evaluate and buy kits and instruments.",
        "Conducted hospital data analysis and Power BI reporting at Hoan My Cuu Long Hospital within the same period to support clinical and administrative management.",
      ],
    },
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist (Medical Laboratory Technologist)",
      location: "Vinh Long, Vietnam",
      startDate: "May 2021",
      endDate: "Apr 2026",
      achievements: [
        "Served as a daily buyer-side user of extraction kits and PCR reagents for molecular diagnostics (qPCR/RT-PCR for SARS-CoV-2) and immunoassay kits (hepatitis, toxocariasis), with intestinal-parasite microscopy and work on hematology and biochemistry platforms; biosafety certificate, Pasteur Institute (2021).",
        "Designed and built a barcode-based specimen traceability and reporting pipeline (from collection to PCR result to provincial case report) replacing handwritten transcription, scaling daily PCR throughput from under 300 to ~4,000 samples (~13x) and cutting turnaround ~40% through workflow and 96-well plate-layout redesign; migrated label printing from BarTender to open-source OpenLabel, still in production; recognized in the Top 50 HIS-COVID Innovations 2021 (Vietnam Ministry of Science and Technology).",
        "Worked daily with clinicians, epidemiologists, and public health officers on outbreak investigations and field specimen collection across the province, while training junior laboratory staff on diagnostic protocols and quality standards.",
        "Maintains active working relationships with CDC Vinh Long and neighboring Mekong Delta CDCs, with first-hand knowledge of how public health laboratories evaluate, procure, and adopt new diagnostic tools.",
      ],
    },
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Digital Transformation Center",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Designs and delivers digital-transformation and applied-AI training programs for government agencies, covering program planning, budgeting, monitoring, and reporting.",
        "Supports local startups and SMBs adopting AI through the provincial innovation hub (SIHUB).",
      ],
    },
    {
      company: "ATP & Hoc Vien AI",
      position: "Founder / Full-stack Engineer",
      location: "Remote, Vietnam",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Built and operates hocvienai.help, a Next.js/TypeScript + Postgres learning platform with LLM features (chatbot, generated quizzes and flashcards), used by paying customers.",
        "Builds multi-agent AI workflows connecting LLMs to files, APIs, and databases via MCP (Model Context Protocol).",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst (Personalization) — Google Gemini-related program",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Rubric-based evaluation of Vietnamese LLM outputs under quality and data-security requirements, working 40 hours/week in English with a US-based (PST) team.",
      ],
    },
  ],
  skills: [
    { category: "Commercial (lab market)", items: ["B2B sales to hospitals & clinical labs", "Client relationship management", "Public-sector stakeholder engagement", "Training & enablement", "Fluent English"] },
    { category: "Molecular & clinical diagnostics", items: ["qPCR/RT-PCR", "DNA/RNA extraction workflows", "SNP genotyping (research)", "Biosafety", "Quality assurance"] },
    { category: "Data & software", items: ["Python", "TypeScript/Node.js", "SQL/Postgres", "Power BI", "Multivariable regression / epidemiological analysis", "Linux, Docker, Git"] },
    { category: "AI/LLM", items: ["Multi-agent orchestration", "MCP", "RAG", "LLM evaluation"] },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Certificate of Completion — Google Cloud Gen AI Academy APAC 2026, Cohort 3 (Hack2Skill)",
    "Biosafety certificate — Pasteur Institute (2021)",
  ],
  achievements: [
    "Top 50 HIS-COVID Innovations 2021 — Vietnam Ministry of Science and Technology (Entry No. 9)",
  ],
};

// Tailored for Pacific Informatics (Zymo Research's Vietnam subsidiary, "PI")
// per the GM's own words (Tran Lam): dealers sell, PI supports dealers; this
// role bundles Bioinformatics services with Zymo kits into one "full solution",
// finds research/product partners around Microbiome, must be able to do
// bioinformatics and know the products like a Specialist, and wants start-up
// style BD. Four pillars in order: builder/start-up → data/computational
// foundation → product specialist from the user side → network for research
// partners. Prose via /nha-van (NotebookLM, 1 idea per ask) + humanizer pass.
// Truth constraints: ~4,000 samples/day (never 8,000); no claim of having done
// NGS/microbiome analysis (only "foundation"); no NGS wet-lab or oncology.
const pacificInformaticsResume: ResumeData = {
  ...defaultResume,
  personal: {
    ...defaultResume.personal,
    title: "Full-Solution Specialist · Lab Scientist × Data Builder × Start-up Operator",
  },
  summary:
    "Able to pair Zymo kits with bioinformatics services into one full solution for the customer, after five years as a daily lab user of extraction and PCR kits and, today, building software and data systems. Reaches potential research partners through an active CDC and hospital network across the Mekong Delta and a current post at the provincial innovation hub under the Vinh Long Department of Science and Technology. Works in start-up mode now: founded ATP and built hocvienai.help to paying customers, through an early period with no revenue. Strong data foundation (Python, TypeScript, SQL; a ~4,000-samples-a-day PCR data pipeline; a first-author genetic association paper), but has not yet run NGS or microbiome analysis as a specialist, and learns by doing real work.",
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "Master of Medical Sciences (MMedSc) — Environmental and Preventive Medicine / Public Health",
      location: "Kanazawa, Japan",
      graduationYear: "2020",
      startYear: "2018",
      bullets: [
        "Coursework and research in English; field data collection and statistical analysis for two published epidemiological studies.",
        "First-author: Hara A., Nguyen M. Phat, et al. \"Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents.\" Obesity Science & Practice. 2021;8(2):199-207. doi:10.1002/osp4.560 (ADRB3 Trp64Arg genotyping, n=600, multivariable logistic regression)",
        "Co-author: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. \"Association between serum 25-hydroxyvitamin D concentrations and chronic pain: Effects of drinking habits.\" Journal of Pain Research. 2020;13:2987-2996. doi:10.2147/JPR.S277979",
      ],
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy, Vietnam",
      degree: "Bachelor of Medical Laboratory Science",
      location: "Can Tho, Vietnam",
      graduationYear: "2015",
      startYear: "2011",
    },
  ],
  experience: [
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Digital Transformation Center (provincial SIHUB)",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Supports local startups and SMBs adopting AI, and designs and delivers digital-transformation training programs for government agencies, including planning, budgeting, monitoring, and reporting.",
        "Holds a working door into public institutions and research-minded units in the Mekong Delta, useful for research and product partnerships.",
      ],
    },
    {
      company: "ATP & Hoc Vien AI",
      position: "Founder / Full-stack Engineer (start-up, self-funded)",
      location: "Remote, Vietnam",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Built and operates hocvienai.help solo: a Next.js/TypeScript + Postgres learning platform with LLM features (chatbot, generated quizzes and flashcards), used by paying customers.",
        "Developed the ATP (Agent Tactics Protocol) framework and multi-agent AI workflows via MCP (Model Context Protocol), connecting LLMs to files, APIs, databases, and remote machines.",
        "Built the product through an early period with no revenue, before customers paid.",
      ],
    },
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist (Medical Laboratory Technologist)",
      location: "Vinh Long, Vietnam",
      startDate: "May 2021",
      endDate: "Apr 2026",
      achievements: [
        "Used DNA/RNA extraction kits and PCR reagents daily for qPCR/RT-PCR (SARS-CoV-2), alongside immunoassays (hepatitis, toxocariasis), intestinal-parasite microscopy, and hematology and biochemistry platforms; biosafety certificate, Pasteur Institute (2021).",
        "Designed and built a barcode specimen traceability data pipeline from collection to PCR result to provincial report, scaling daily throughput from under 300 to ~4,000 samples (~13x) and cutting turnaround time ~40% through workflow and 96-well plate-layout redesign; migrated label printing from BarTender to open-source OpenLabel, still in production. Top 50 HIS-COVID Innovations 2021 (Vietnam Ministry of Science and Technology).",
        "Trained junior staff on protocols and quality standards, and worked daily with clinicians, epidemiologists, and public health officers on outbreak investigations and field specimen collection.",
        "Maintains active working relationships with CDC Vinh Long, other Mekong Delta CDCs, and hospitals, with first-hand knowledge of how public labs evaluate, procure, and adopt new tools.",
      ],
    },
    {
      company: "Diagnostics distributors (multiple)",
      position: "Sales Representative — Laboratory Consumables & Diagnostics Equipment",
      location: "Mekong Delta, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Sold laboratory consumables and diagnostics equipment B2B to hospitals and clinical labs across the Mekong Delta.",
        "Built relationships with laboratory heads and hospital purchasing departments, with technical credibility from parallel part-time work as a lab technician.",
        "Knows from the dealer seat what a vendor's specialist must supply to distributors: technical answers, demos, training, and application support.",
        "Performed hospital data analysis and Power BI reporting at Hoan My Cuu Long Hospital in the same period.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst (Personalization) — Google Gemini-related program",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Ran rubric-based evaluation of Vietnamese LLM outputs under quality and data-security requirements, 40 hours a week in English with a US-based (PST) team.",
      ],
    },
  ],
  skills: [
    { category: "Data & software", items: ["Python", "TypeScript/Node.js", "SQL/Postgres", "Bash", "Power BI", "Multivariable regression / epidemiological analysis", "Linux, Docker, Git", "Multi-agent orchestration, MCP, RAG, LLM evaluation"] },
    { category: "Diagnostics & lab", items: ["qPCR/RT-PCR", "DNA/RNA extraction workflows", "SNP genotyping (research)", "Barcode traceability & LIS-style pipelines", "Biosafety", "Quality assurance", "Staff training"] },
    { category: "Business development & partnerships", items: ["B2B sales to hospitals & clinical labs", "Dealer/distributor support insight", "Public-sector & research-institution engagement", "Training & enablement", "Fluent English"] },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Certificate of Completion — Google Cloud Gen AI Academy APAC 2026, Cohort 3 (Hack2Skill)",
    "Biosafety certificate — Pasteur Institute (2021)",
  ],
  achievements: [
    "Top 50 HIS-COVID Innovations 2021 — Vietnam Ministry of Science and Technology (Entry No. 9)",
  ],
};

// Tailored for "Associate Researcher (Molecular biology / genetics / cell biology)"
// at a biotech company in HCMC (stem-cell / EV longevity field). Built on
// cdcLabResume. Emphasis follows the JD's own order of responsibilities:
// research data + publication first, then molecular lab, then coordination and
// training. Honesty gates: no cell-culture / stem-cell / EV / exosome claims
// (real gap, left empty), no clinical-trial management claim, degree stays
// MMedSc, throughput figure is ~4,000/day.
const molecularResearcherResume: ResumeData = {
  ...defaultResume,
  personal: {
    ...defaultResume.personal,
    title: "Molecular Laboratory Scientist · Research Data & Publication",
  },
  summary:
    "Brings five years of molecular diagnostics experience at a provincial CDC alongside an MMedSc from Kanazawa University with two peer-reviewed international publications, including a first-author gene-polymorphism study. Performed hands-on collection of health check-up research data behind those publications. Built barcode-based data pipelines that took PCR throughput from under 300 to about 4,000 samples a day while cutting turnaround about 40 percent. Strengths sit in molecular laboratory work, research data, and publication.",
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "Master of Medical Sciences (MMedSc) — Environmental and Preventive Medicine",
      location: "Kanazawa, Japan",
      startYear: "2018",
      graduationYear: "2020",
      bullets: [
        "Took part in field collection of health check-up data in a Japanese rural cohort, establishing the dataset behind two peer-reviewed publications, and contributed to data compilation, statistical analysis, and manuscript preparation as first author on one of them.",
        "Completed degree taught entirely in English, with the first-author work being a gene-polymorphism and lifestyle association study that provided a working basis for reading and designing genetic association research.",
      ],
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy, Vietnam",
      degree: "Bachelor of Laboratory Science",
      location: "Can Tho, Vietnam",
      startYear: "2011",
      graduationYear: "2015",
    },
  ],
  experience: [
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist (Molecular Diagnostics)",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "May 2026",
      achievements: [
        "Designed and built a barcode-based specimen traceability system and data pipeline on Google Sheets and Google Apps Script, increasing daily PCR throughput from under 300 to about 4,000 samples (roughly 13x) and earning recognition in the Top 50 HIS-COVID Innovations 2021 by Vietnam's Ministry of Science and Technology.",
        "Reduced test turnaround time by about 40 percent through workflow redesign and plate layout optimization.",
        "Conducted real-time PCR and RT-PCR testing for SARS-CoV-2 alongside immunoassay procedures, running a diagnostic menu of hepatitis, intestinal parasites by wet mount, and toxocariasis.",
        "Helped set up the new biosafety level 2 molecular laboratory in 2021, installing and commissioning the real-time PCR system, automated nucleic-acid extractor, and biosafety cabinet while drafting SOPs.",
        "Formulated in-house PCR positive controls and trained junior laboratory staff and front-line health workers in specimen collection protocols.",
        "Carried out outbreak investigations and field specimen collection in direct collaboration with clinicians and epidemiologists.",
      ],
    },
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Digital Transformation Center",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Designs and delivers training programmes on digital transformation and applied AI for government staff, including curriculum design and hands-on implementation support.",
        "Maintains an active working relationship with the provincial CDC and neighbouring Mekong Delta preventive-medicine units, communicating technical progress to non-specialist stakeholders.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst — Gemini-related programme",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language AI outputs against quality rubrics and data-security requirements, working 40 hours/week in English with a US-based team.",
      ],
    },
  ],
  skills: [
    {
      category: "Molecular biology & diagnostics",
      items: [
        "Real-time PCR / RT-PCR",
        "Nucleic-acid extraction (manual & automated)",
        "Immunoassay",
        "In-house positive controls",
        "Parasitology (wet mount)",
        "Microbiological culture on agar plates (student training)",
        "BSL-2 biosafety",
        "SOP writing & quality assurance",
      ],
    },
    {
      category: "Research data & analysis",
      items: [
        "Research data collection (health check-up cohort)",
        "Data compilation & cleaning",
        "Statistical analysis",
        "Data visualisation (Power BI)",
        "Scientific writing & publication",
        "Genetic association study design (reading level)",
      ],
    },
    {
      category: "Tools",
      items: ["Python", "TypeScript", "SQL", "Power BI", "Google Sheets / Apps Script", "Microsoft Office", "Linux"],
    },
    {
      category: "Working style",
      items: ["Planning & time management", "Cross-team communication", "Staff training", "Fluent working English"],
    },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Biosafety certificate — Pasteur Institute (2021)",
    "ORCID: 0000-0002-2706-9572",
  ],
  achievements: [
    "First-author: Hara A., Nguyen M. Phat, Tsujiguchi H., et al. \"Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents: a cross-sectional study.\" Obesity Science & Practice. 2021;8(2):199-207. doi:10.1002/osp4.560",
    "Co-author: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. \"Association between serum 25-hydroxyvitamin D concentrations and chronic pain: Effects of drinking habits.\" Journal of Pain Research. 2020;13:2987-2996. doi:10.2147/JPR.S277979",
    "Top 50 HIS-COVID Innovations 2021 — Vietnam Ministry of Science and Technology (Entry No. 9)",
  ],
};

// BioTuring — Product Specialist / Biology Track (BIO Future "Coming Home"),
// HCMC on-site. Ordered to mirror the JD's own responsibility list: product
// expertise, technical subject matter expert, demos & client training,
// translating user feedback, documentation & QA, roadmap, staying current.
// Honesty constraints: no NGS/single-cell/spatial analysis claims, no cell
// culture, throughput figure is ~4,000/day.
const bioturingProductSpecialistResume: ResumeData = {
  ...molecularResearcherResume,
  personal: {
    ...molecularResearcherResume.personal,
    title: "Bioinformatics Product Specialist · Molecular Scientist × Technical Trainer × Data Builder",
  },
  summary:
    "Molecular scientist who now teaches software for a living. An MMedSc from Kanazawa University and a first-author gene-polymorphism paper support the technical subject matter expert role with researchers. Five years of molecular diagnostics at a provincial CDC make a demo audience of former colleagues. Designs and personally delivers applied-AI training today using official Anthropic Academy content. Product demos and customer training are already the day job. Rubric-based evaluation of AI outputs at Turing is hands-on QA plus criteria writing. A barcode data pipeline took a CDC lab from under 300 to about 4,000 PCR samples a day. Turnaround time fell about 40 percent.",
  education: molecularResearcherResume.education,
  experience: [
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Digital Transformation Center",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Designs and teaches digital transformation and applied AI for government staff. Covers curriculum design, live delivery and follow-up implementation support.",
        "Teaches business owners and teams using official Anthropic Academy content (Claude 101, AI Fluency Framework, MCP, Multi-Agent Systems, Claude Code) in 1:1 VIP intensive, small-group and on-site formats.",
        "Built and operates hocvienai.help, an AI learning platform with paying students. Runs an integrated chatbot and automated student management.",
        "Explains technical progress to non-specialist stakeholders. Maintains working relationships with the provincial CDC and neighbouring Mekong Delta preventive-medicine units.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst — Google Gemini-related programme",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Scored AI outputs against rubrics, applying Google's quality and data-security standards. Wrote the evaluation criteria as well as applying them.",
        "Worked 40 hours a week in English with a US-based team. Reported defects and edge cases in a form the product side could act on.",
      ],
    },
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist (Molecular Diagnostics)",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "May 2026",
      achievements: [
        "Built a barcode specimen traceability system and data pipeline, from collection to PCR result to provincial report. Scaled daily throughput from under 300 to about 4,000 samples, roughly 13x, and cut turnaround time about 40 percent. Recognised in the Top 50 HIS-COVID Innovations 2021 by Vietnam's Ministry of Science and Technology.",
        "Ran real-time PCR and RT-PCR for SARS-CoV-2, hepatitis, intestinal parasites and toxocariasis. That bench work shows how a laboratory's workflow and data actually behave. It also identifies who the end user of laboratory software is.",
        "Helped commission the new BSL-2 molecular laboratory in 2021. Installed the real-time PCR system, automated nucleic-acid extractor and biosafety cabinet. Drafted the SOPs that went with them.",
        "Trained junior laboratory staff and front-line health workers on specimen collection protocols and quality standards. Formulated in-house PCR positive controls.",
        "Worked daily with clinicians and epidemiologists on outbreak investigations. Collected field specimens across outbreak areas.",
      ],
    },
    {
      company: "Diagnostics distributors (multiple)",
      position: "Sales Representative — Laboratory Consumables & Diagnostics Equipment",
      location: "Mekong Delta, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Sold laboratory consumables and diagnostics equipment B2B to hospitals and clinical laboratories across the Mekong Delta. Provided technical answers and product consultation in front of the customer.",
        "Built relationships with laboratory heads and hospital purchasing departments. Gained technical credibility from parallel part-time work as a laboratory technician.",
      ],
    },
  ],
  skills: [
    {
      category: "Scientific & molecular",
      items: [
        "Human genetics / gene-polymorphism association studies (first-author publication)",
        "Real-time PCR / RT-PCR",
        "Nucleic-acid extraction (manual & automated)",
        "Molecular diagnostics workflows",
        "Research data collection (health check-up cohort)",
        "Statistical analysis",
        "Reading & interpreting primary scientific literature",
        "BSL-2 biosafety",
      ],
    },
    {
      category: "Software & data",
      items: [
        "Python",
        "TypeScript",
        "SQL",
        "Bash",
        "Barcode traceability & LIS-style data pipelines",
        "Power BI",
        "Google Sheets / Apps Script",
        "Multi-agent AI systems, MCP, LLM evaluation",
        "Linux, Git",
      ],
    },
    {
      category: "Training, demo & documentation",
      items: [
        "Product demos & client training",
        "Curriculum design and live teaching (1:1, small group, on-site)",
        "Official Anthropic Academy instructor content",
        "SOP and technical documentation writing",
        "Rubric-based QA and evaluation criteria",
        "Gathering user feedback and turning it into actionable requirements",
        "Fluent working English",
        "Vietnamese citizen, based in Can Tho (Mekong Delta), open to relocating to Ho Chi Minh City",
      ],
    },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Certificate of Completion — Google Cloud Gen AI Academy APAC 2026, Cohort 3 (Hack2Skill), cert ID 2026H2S09GCGENAIAPACC3-P00400",
    "Biosafety certificate — Pasteur Institute (2021)",
    "ORCID: 0000-0002-2706-9572",
  ],
  achievements: molecularResearcherResume.achievements,
};

// WHO — Internship, Ethics Team, Foresight/Leadership & Ethics in Science (FLS),
// Science for Health Division, Geneva. Ordered to mirror the vacancy's own duty
// list: public health surveillance workstream first, then anticipatory
// governance of emerging technologies (TArGET) and responsible AI use, then
// literature review / technical outputs, then convening and outreach.
// Honesty constraints: never imply current enrolment (graduated 2020), never
// claim bioethics expert / ethicist / ethics-committee membership, throughput
// figure is ~4,000/day, barcode workflow adoption is time-scoped to the
// pandemic peak, no ISO 42001 course (not evidenced in profile.md).
const whoEthicsInternResume: ResumeData = {
  ...molecularResearcherResume,
  personal: {
    ...molecularResearcherResume.personal,
    title: "Public Health Scientist · Surveillance Systems & Responsible AI Governance",
  },
  summary:
    "Spent five years in public health laboratory work at a provincial CDC in Vietnam, serving the province's communicable disease control and surveillance programmes. Holds an MMedSc from Kanazawa University and two peer-reviewed publications, one as first author. Now designs and teaches applied-AI and digital governance training for government officials. Brings the view from a middle-income country, which is where WHO's work on building health ethics capacity has to land.",
  experience: [
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "May 2026",
      achievements: [
        "Conducted molecular and immunoassay diagnostics within the province's communicable disease control and surveillance programmes, and took part in outbreak investigations and field specimen collection alongside clinicians and epidemiologists.",
        "Built a barcode specimen traceability system on Google Sheets and Google Apps Script that took daily PCR processing from under 300 to about 4,000 samples, recognised in the Top 50 HIS-COVID Innovations 2021 by Vietnam's Ministry of Science and Technology.",
        "Cut laboratory turnaround time by about 40 percent. The workflow was adopted as the standard provincial process during the pandemic peak.",
        "Reported diagnostic results into the provincial emergency response system when requested, the point where surveillance data meets decisions that affect people.",
        "Helped set up a BSL-2 molecular laboratory in 2021, drafted standard operating procedures, and trained front-line health workers in specimen collection.",
      ],
    },
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Digital Transformation Center",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Designs, delivers and teaches digital transformation and applied-AI training for government officials, using official Anthropic Academy content including the AI Fluency Framework, so that public servants learn to use AI responsibly in their own work.",
        "Teaches a module on VNeID, Vietnam's national digital identity platform, which is integrating citizen health check-up records. The module covers the practical governance questions that arise when health data is joined up at national scale.",
        "Keeps an active working relationship with Vinh Long CDC and neighbouring Mekong Delta provincial CDCs, and explains technical material to non-specialist audiences.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst — Gemini-related programme",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language AI outputs against quality rubrics and data-security requirements, working 40 hours a week in English with a US-based team.",
      ],
    },
    {
      company: "Laboratory supply and equipment distributors",
      position: "Sales Representative (with part-time laboratory work)",
      location: "Mekong Delta, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Sold laboratory supplies and equipment to hospitals and preventive-medicine units while working part time in diagnostic laboratories.",
      ],
    },
  ],
  skills: [
    {
      category: "Public health & surveillance",
      items: [
        "Communicable disease surveillance programmes",
        "Outbreak investigation & field specimen collection",
        "Molecular diagnostics (real-time PCR / RT-PCR)",
        "Immunoassay",
        "BSL-2 biosafety",
        "SOP writing & quality assurance",
        "Reporting into provincial emergency response",
        "Training front-line health workers",
      ],
    },
    {
      category: "Research & writing",
      items: [
        "Academic literature review",
        "Research data collection (health check-up cohort)",
        "Data compilation & statistical analysis",
        "Scientific writing & peer-reviewed publication",
        "Drafting notes, summaries and presentations",
      ],
    },
    {
      category: "Responsible AI & digital governance",
      items: [
        "Rubric-based evaluation of AI outputs",
        "Data-security requirements in AI work",
        "AI Fluency Framework (Anthropic Academy) instruction",
        "Digital transformation training for public servants",
        "Digital identity & health data integration (teaching)",
      ],
    },
    {
      category: "Languages & tools",
      items: [
        "Vietnamese (native)",
        "English (professional working proficiency; English-taught master's, English-language publications, daily use with a US team)",
        "Microsoft Word, Excel, PowerPoint",
        "Google Sheets / Apps Script",
        "Power BI",
        "Python, SQL, Linux",
      ],
    },
  ],
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "Master of Medical Sciences (MMedSc) — Environmental and Preventive Medicine",
      location: "Kanazawa, Japan",
      startYear: "2018",
      graduationYear: "2020",
      bullets: [
        "Completed an English-taught degree and collected health check-up field data in a Japanese rural cohort, building the dataset behind two peer-reviewed papers.",
        "Handled data compilation, statistical analysis and manuscript preparation, as first author on one of the two publications.",
      ],
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy, Vietnam",
      degree: "Bachelor of Laboratory Science",
      location: "Can Tho, Vietnam",
      startYear: "2011",
      graduationYear: "2015",
    },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Biosafety certificate — Pasteur Institute (2021)",
    "Certificate of Completion — Google Cloud Gen AI Academy APAC 2026, Cohort 3",
    "Top 50 HIS-COVID Innovations 2021 — Vietnam Ministry of Science and Technology (Entry No. 9)",
    "ORCID: 0000-0002-2706-9572",
  ],
  achievements: [
    "First-author: Hara A., Nguyen M. Phat, Tsujiguchi H., et al. \"Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents: a cross-sectional study.\" Obesity Science & Practice. 2021;8(2):199-207. doi:10.1002/osp4.560",
    "Co-author: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. \"Association between serum 25-hydroxyvitamin D concentrations and chronic pain: Effects of drinking habits.\" Journal of Pain Research. 2020;13:2987-2996. doi:10.2147/JPR.S277979",
    "Volunteering — Coach for College (Duke University / Peacework), summer 2013, Hau Giang, Vietnam: co-taught physics and tennis with US student-athletes at a summer camp for rural lower-secondary students, and served as the camp interpreter and the bridge between the two languages and cultures.",
  ],
};

// Abbott — Science Content Specialist (Retailer), HCMC, 3rd-party service
// contract. Angle order: reads primary scientific literature -> real medical
// training -> teaching/content production -> rubric-based content review.
// Honesty constraints: NO nutrition/mother-and-baby content-industry claim,
// NO Vietnamese advertising-regulation claim, NO livestream, NO video
// production (profile.md has no evidence of video/script work), ~4,000/day.
const abbottScienceContentResume: ResumeData = {
  ...molecularResearcherResume,
  personal: {
    ...molecularResearcherResume.personal,
    title: "Medical Scientist · Science Communication & Content Quality",
  },
  summary:
    "Medical and laboratory science background built inside the public health system. Reads research papers and clinical guidelines in the original, with an MMedSc from Kanazawa University and first authorship on a study of overweight, lifestyle and genetics in Obesity Science & Practice. Teaches for a living, which means turning hard technical material into something non-specialists can follow. Reviews content against written quality rubrics, most recently for a US-based team.",
  experience: [
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Digital Transformation Centre",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Designs, delivers and personally teaches a digital transformation and applied AI training programme for government staff using official Anthropic Academy content, turning difficult technical material into lessons non-specialists can follow.",
        "Runs hocvienai.help, an online learning platform with paying students, producing the lessons and course content personally.",
        "Explains technical progress to non-specialist stakeholders while keeping an active working relationship with the provincial CDC and neighbouring preventive-medicine units.",
      ],
    },
    {
      company: "Turing Enterprises, Inc.",
      position: "AI Quality Analyst — Gemini-related programme",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Reviewed outputs against written quality rubrics and returned structured improvement feedback, working to Google's quality standards and data-security requirements.",
        "Worked 40 hours a week in English with a US-based team, applying the same criteria consistently across a high volume of material.",
      ],
    },
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "May 2026",
      achievements: [
        "Ran five years of molecular diagnostics supporting provincial disease-prevention programmes, performing real-time PCR and RT-PCR alongside immunoassay work.",
        "Trained front-line health workers in correct specimen collection during the COVID-19 pandemic, coaching non-specialists until they could perform a technical procedure reliably.",
        "Designed a barcode specimen-traceability system and data pipeline on Google Sheets and Apps Script, taking daily PCR throughput from under 300 to about 4,000 samples, roughly thirteen times.",
        "Cut test turnaround time by about 40 percent through workflow redesign and plate layout optimisation; the system was adopted as the standard provincial procedure during the peak of the pandemic.",
        "Recognised in the Top 50 HIS-COVID Innovations 2021 by Vietnam's Ministry of Science and Technology, and helped set up a new biosafety level 2 molecular laboratory including drafting SOPs.",
      ],
    },
    {
      company: "Laboratory supply distributors",
      position: "Sales Representative (part-time laboratory work)",
      location: "Can Tho, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Sold laboratory supplies and equipment for distribution companies while doing part-time laboratory work and hospital data analysis in Power BI.",
      ],
    },
  ],
  skills: [
    {
      category: "Science communication",
      items: [
        "Reading primary research papers and clinical guidelines",
        "Translating technical material for non-specialists",
        "Curriculum and lesson design",
        "Classroom teaching and training delivery",
        "Scientific writing and publication",
        "Working English (written and spoken)",
      ],
    },
    {
      category: "Medical & nutrition science background",
      items: [
        "Environmental and preventive medicine (MMedSc)",
        "Obesity, lifestyle and gene-association research",
        "Micronutrient research (serum 25-hydroxyvitamin D)",
        "Medical laboratory science (BSc)",
        "Molecular diagnostics (real-time PCR / RT-PCR)",
        "Immunoassay",
      ],
    },
    {
      category: "Content quality & review",
      items: [
        "Rubric-based output review",
        "Structured improvement feedback",
        "Criteria and SOP writing",
        "Quality assurance workflows",
        "Training non-specialists to a standard",
      ],
    },
    {
      category: "Data",
      items: [
        "Performance data review",
        "Data compilation and cleaning",
        "Statistical analysis",
        "Power BI",
        "Google Sheets / Apps Script",
      ],
    },
  ],
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "MMedSc (Master of Medical Sciences) — Environmental and Preventive Medicine",
      location: "Kanazawa, Japan",
      startYear: "2018",
      graduationYear: "2020",
      bullets: [
        "Completed a Master of Medical Sciences in Environmental and Preventive Medicine taught entirely in English, collecting health check-up data in a Japanese rural cohort that became the dataset behind two peer-reviewed papers.",
        "Contributed to data compilation, statistical analysis and manuscript preparation as first author on the overweight and lifestyle study, so reading research papers and clinical guidelines in the original is routine work rather than a skill still to be acquired.",
      ],
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy, Vietnam",
      degree: "BSc Medical Laboratory Science",
      location: "Can Tho, Vietnam",
      startYear: "2011",
      graduationYear: "2015",
    },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Google Cloud Gen AI Academy APAC 2026, Cohort 3 — Certificate of Completion",
    "Biosafety certificate — Pasteur Institute (2021)",
    "ORCID: 0000-0002-2706-9572",
  ],
};

// FPT Long Chau — Deputy Director of Testing Operations (HCMC). Ordered to the
// JD's own seven duty groups: collection-point network operations, new-point
// Go-live, training, lab coordination / specimen journey, optimisation,
// customer incidents, reporting. Honesty constraints: no management titles
// (he is a specialist), throughput is ~4,000/day, provincial adoption is
// time-scoped to the pandemic peak only, no dated Power BI employer entry.
const longchauLabOpsResume: ResumeData = {
  ...molecularResearcherResume,
  personal: {
    ...molecularResearcherResume.personal,
    title: "Laboratory Operations · Specimen Journey Systems & Throughput Optimisation",
  },
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "Master of Medical Sciences (MMedSc) — Environmental and Preventive Medicine",
      location: "Kanazawa, Japan",
      startYear: "2018",
      graduationYear: "2020",
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy, Vietnam",
      degree: "BSc Medical Laboratory Science",
      location: "Can Tho, Vietnam",
      startYear: "2011",
      graduationYear: "2015",
    },
  ],
  summary:
    "Designed and ran a specimen journey system at provincial scale. Standardised the SOPs and workflow behind it, taking daily throughput from under 300 to about 4,000 specimens and cutting turnaround time by about 40 percent. Trained front-line health workers and laboratory staff on specimen collection and machine operation. Analyses operational data to improve productivity and keep the process consistent across sites.",
  experience: [
    {
      company: "Vinh Long Provincial CDC",
      position: "Laboratory / Diagnostics Specialist",
      location: "Vinh Long, Vietnam",
      startDate: "2021",
      endDate: "May 2026",
      achievements: [
        "Designed a barcode specimen-traceability system built on Google Sheets and Apps Script as a lightweight custom LIMS, replacing manual hand-copying of patient details from paper request forms onto specimen tubes — the step that drove errors and queues. Each specimen is coded once at reception, labelled, and scanned at every step after that.",
        "Increased daily throughput from under 300 to about 4,000 specimens a day, roughly thirteen times, and reduced turnaround time by about 40 percent through workflow redesign and 96-well plate layout optimisation.",
        "Handled the COVID-19 testing workflow from specimen collection through to the final result, using barcode scans for step-by-step traceability, and reported results to the provincial response system as requested.",
        "Joined from day one to establish a new biosafety level 2 (BSL-2) molecular biology laboratory in 2021, installing a real-time PCR system, automated nucleic-acid extractor and biosafety cabinet, and bringing them into routine operation.",
        "Wrote standard operating procedures and trained personnel on machine operation to establish consistent laboratory workflows and process compliance.",
        "Trained front-line health workers in specimen collection during the COVID-19 pandemic and trained junior staff inside the laboratory.",
        "Formulated in-house PCR positive controls as a quality-control tool and performed diagnostic testing across hepatitis, intestinal parasites by wet mount, toxocariasis, SARS-CoV-2 PCR and immunoassay.",
        "The system was adopted as the shared provincial process during the pandemic peak and was recognised in the Top 50 HIS-COVID Innovations 2021 by Vietnam's Ministry of Science and Technology.",
      ],
    },
    {
      company: "OpenELIS Global (open source) · OpenELIS Vietnam",
      position: "Vietnamese Language Coordinator · Open-Source Contributor · Implementer",
      location: "Remote",
      startDate: "2026",
      endDate: "Present",
      achievements: [
        "Serves as Vietnamese Language Coordinator for OpenELIS Global, invited by the product lead at DIGI, University of Washington in October 2026, bringing the Vietnamese interface to 100 percent completion on Transifex at 13,107 of 13,107 strings.",
        "Contributed to DIGI-UW/OpenELIS-Global-2 by authoring pull request 4724 for multi-architecture container images (amd64 and arm64), merged in October 2026, with six further pull requests currently open and under review covering accent-insensitive patient search, eGFR CKD-EPI 2021, an add-on mechanism, accession-number handling and dashboard theming.",
        "Deploys and runs an MPL-2.0 fork for one private laboratory, operating in a parallel trial alongside that laboratory's existing LIS since October 2026 without replacing it, with weekly upstream syncing.",
        "Delivered a full Vietnamese interface, patient registration by scanning the QR code on national ID cards, bulk loading of health check-up group lists from Excel, eGFR CKD-EPI 2021 calculation, a cross-plausibility rule set, FHIR R4 connectivity pending account access, and edge-device result reading directly off analysers (HORIBA H500, Roche cobas e411, Beckman AU680, SQA-iO) in trial mode.",
        "Works the complete specimen journey inside OpenELIS across test ordering, collection, analyser processing, result validation and report delivery, tracking turnaround time through the system's own reporting.",
      ],
    },
    {
      company: "Vinh Long Department of Science and Technology",
      position: "Specialist, Innovation and Digital Transformation Centre",
      location: "Vinh Long, Vietnam",
      startDate: "May 2026",
      endDate: "Present",
      achievements: [
        "Designs and personally teaches training programmes on digital transformation and applied AI for government staff.",
        "Runs hocvienai.help, an online learning platform serving paying students.",
      ],
    },
    {
      company: "Turing",
      position: "AI Quality Analyst — Gemini-related programme",
      location: "Remote",
      startDate: "April 2026",
      endDate: "July 2026",
      achievements: [
        "Evaluated Vietnamese-language AI outputs against written rubrics for quality and data security, working 40 hours a week in English with a US-based team to measure performance against defined criteria.",
      ],
    },
    {
      company: "Diagnostics distributors, Mekong Delta",
      position: "Laboratory Consumables & Equipment Sales",
      location: "Mekong Delta, Vietnam",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Distributed laboratory consumables and equipment to hospitals and labs across the Mekong Delta alongside part-time laboratory work, gaining working knowledge of the diagnostics supply chain and laboratory procurement.",
      ],
    },
  ],
  skills: [
    {
      category: "Laboratory operations",
      items: [
        "Specimen journey design (reception → collection → transport → lab run → result return)",
        "Turnaround time tracking & reduction",
        "Throughput & productivity optimisation",
        "Error-rate reduction",
        "New laboratory set-up & equipment commissioning",
        "BSL-2 biosafety",
      ],
    },
    {
      category: "Process design & quality",
      items: [
        "SOP writing & standardisation",
        "Barcode traceability systems",
        "LIMS: OpenELIS Global (Vietnamese language coordinator; open-source contributor); lightweight specimen-tracking system built on Google Sheets + Apps Script",
        "In-house quality controls",
        "Staff training & refresher training",
        "Incident investigation & root-cause follow-up",
      ],
    },
    {
      category: "Data & reporting",
      items: [
        "Operational data analysis (Power BI, SQL, Python)",
        "Rubric-based quality evaluation",
        "Statistical analysis & scientific writing",
      ],
    },
    {
      category: "Tools",
      items: [
        "Excel",
        "PowerPoint",
        "Power BI",
        "Google Sheets / Apps Script",
        "Python",
        "SQL",
        "Bash",
        "Fluent working English",
      ],
    },
  ],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (Nov 2026; score 943, pass mark 720; valid to Nov 2027) — verify: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (Nov 2026; score 898, pass mark 720) — verify: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Biosafety certificate — Pasteur Institute (2021)",
    "Top 50 HIS-COVID Innovations 2021 — Vietnam Ministry of Science and Technology (Entry No. 9)",
    "ORCID: 0000-0002-2706-9572",
  ],
  achievements: [
    "First-author: Hara A., Nguyen M. Phat, Tsujiguchi H., et al. \"Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents: a cross-sectional study.\" Obesity Science & Practice. 2021;8(2):199-207.",
    "Co-author: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. \"Association between serum 25-hydroxyvitamin D concentrations and chronic pain: Effects of drinking habits.\" Journal of Pain Research. 2020;13:2987-2996.",
  ],
};

// SIS Việt Nam — Kỹ sư nghiên cứu và phát triển sản phẩm (R&D), thiết bị can
// thiệp mạch máu (catheter, stent, coil). Vietnamese CV (lang: "vi"), ordered
// to the JD's five duty groups: design (parametric + CAD), prototyping/testing
// (simulation + literature-based design improvement), design control
// (traceable design notes, tool-error catalogue), technical documentation,
// transfer. Prose via /nha-van (NotebookLM, one idea per ask) + humanizer
// pass; facts from 11_operator/profile.md, form-fill.md, and the stent
// campaign's HO-SO-SU-THAT.md / stent-ring.md. Honesty gates: degrees are
// exactly "Cử nhân Kỹ thuật Xét nghiệm Y học" and "Thạc sĩ Khoa học Y khoa
// (Medical Sciences)"; geometry/formulas credited to Open Stent Design
// (Bonsignore); every stent figure is simulation only; no ISO 13485/14971,
// AutoCAD, fabrication, or bench-test claims; no customer name for the
// OpenELIS pilot; "parallel trial", not "replaced"; pandemic-peak scoping for
// the provincial barcode workflow; Turing feature name withheld.
const sisStent: ExperienceItem = {
      company: "Nghiên cứu và thiết kế độc lập — stent nitinol tự bung cho mạch ngoại biên (in-silico)",
      position: "Quy trình thiết kế và mô phỏng in-silico trên nền Open Stent Design (chi tiết: stent.agentdo.agency)",
      location: "Cần Thơ",
      startDate: "08/2026",
      endDate: "nay",
      achievements: [
        "Chuyển đổi (port) bộ công thức Open Stent Design (Craig Bonsignore, CC-BY-SA) từ Python sang TypeScript, đối soát hai bản khớp tới 14 chữ số; dựng vòng tối ưu đa mục tiêu NSGA-II (pymoo) trên mô hình giải tích, 5 hạt giống × 40 thế hệ × 30 phương án, gộp thành mặt Pareto. Bộ tham số chọn ra: 17 đỉnh sóng mỗi vành, 10 vành, thanh rộng 0,154 mm, thành ống 0,150 mm, ống cắt Ø1,92 mm, nung định hình Ø8,0 mm cho mạch Ø6,5 mm.",
        "Dựng mô hình CAD bằng SolidWorks (Wrap lên ống) và Autodesk Fusion từ đúng bộ tham số đó; xuất STEP, F3D, SLDPRT và bản vẽ cắt laser DXF/PDF có ghi chú tiết diện hình thang do cắt laser hướng tâm. Thể tích CAD lệch 0,03 % so với tính toán giải tích.",
        "Mô phỏng phần tử hữu hạn trên Abaqus: một ô vành nitinol siêu đàn hồi (tham số Prasad 2012) ép từ Ø8,0 xuống Ø1,92 mm, biến dạng lớn nhất khoảng 21 % ở chỗ gập, hai mức lưới lệch nhau vài phần trăm; mô hình dầm cả cây (10 vành, 36 cầu nối) thử uốn 30° và 90°, kéo dọc 5 %, xoắn 45°; ép co cả cây bằng Abaqus/Explicit (sơ bộ). Mọi con số là kết quả mô phỏng.",
        "Đối chiếu tài liệu tiếng Anh (Pelton 2008 và khuyến nghị FDA 2005 về mỏi, Alaimo 2017, khuyến nghị dựng FEA cho stent nitinol) để lấy ngưỡng biến dạng 8–12 % và khoảng lực kháng nén công bố 0,39–1,7 N/cm; phân tích độ nhạy các thông số hình học (độ dài thanh, bề rộng thanh, số đỉnh), xác định độ dài thanh là thông số ảnh hưởng mạnh nhất, đề xuất phương án thử thanh dài 1,6 mm, rộng 0,12 mm để đưa biến dạng và lực kháng nén về trong khoảng công bố.",
        "Lập hồ sơ kỹ thuật truy xuất được: mỗi con số dán nhãn [NGUỒN], [SUY RA] hay [GIẢ ĐỊNH]; tổng hợp 14 ca lỗi của chính công cụ (ví dụ chép công thức sang ngôn ngữ khác sai 2,44 lần; dán nhầm nhãn lực xuyên tâm lên lực vòng, sai số 2π) và 11 quy tắc phát hiện lỗi áp dụng trong pipeline.",
        "Dựng trang web 3D tái hiện 9 thế hệ stent bằng mô hình tham số (xoay, nén, bung; tải được CAD, bản vẽ, kết quả FEA); tự động hoá vòng lặp giữa CAD, tối ưu và mô phỏng bằng script Python và AI.",
      ],
    };
const sisOpenElis: ExperienceItem = {
      company: "OpenELIS Vietnam",
      position: "Người triển khai chính · Người đóng góp mã nguồn mở · Điều phối viên tiếng Việt — bản fork mã nguồn mở của OpenELIS Global 2 (DIGI, Đại học Washington)",
      location: "Đồng Tháp / từ xa",
      startDate: "10/2026",
      endDate: "nay",
      achievements: [
        "Triển khai và vận hành bản fork OpenELIS Global 2 cho một phòng xét nghiệm tư nhân tại Đồng Tháp, chạy thử song song với phần mềm cũ từ tháng 10/2026; xây dựng giao diện tiếng Việt và kết nối đọc kết quả từ 4 máy xét nghiệm (đang chạy thử).",
        "Đóng góp mã nguồn mở cho dự án gốc: PR #4724 (ảnh container đa kiến trúc amd64 + arm64) được nhận ngày 15/10/2026, 6 PR khác đang chờ duyệt; điều phối viên ngôn ngữ tiếng Việt do DIGI – Đại học Washington mời.",
      ],
    };
const sisSoKhcn: ExperienceItem = {
      company: "Sở Khoa học và Công nghệ tỉnh Vĩnh Long",
      position: "Chuyên viên, Phòng Đổi mới sáng tạo và Khởi nghiệp — Trung tâm Đổi mới sáng tạo và Chuyển đổi số",
      location: "Vĩnh Long",
      startDate: "05/2026",
      endDate: "nay",
      achievements: [
        "Hỗ trợ doanh nghiệp địa phương và dự án khởi nghiệp ứng dụng AI, công nghệ số vào quy trình vận hành.",
        "Thiết kế và trực tiếp giảng chương trình đào tạo chuyển đổi số, ứng dụng AI cho cán bộ.",
      ],
    };
const sisTuring: ExperienceItem = {
      company: "Turing (Mỹ)",
      position: "Chuyên viên đánh giá chất lượng AI — chương trình liên quan Gemini của Google",
      location: "Từ xa",
      startDate: "04/2026",
      endDate: "07/2026",
      achievements: [
        "Đánh giá chất lượng câu trả lời AI tiếng Việt theo bộ tiêu chí chấm và yêu cầu bảo mật dữ liệu, 40 giờ/tuần; báo cáo và giao tiếp hoàn toàn bằng tiếng Anh với đội ở Mỹ.",
      ],
    };
const sisCdc: ExperienceItem = {
      company: "Trung tâm Kiểm soát bệnh tật (CDC) tỉnh Vĩnh Long",
      position: "Viên chức kỹ thuật, Phòng xét nghiệm sinh học phân tử",
      location: "Vĩnh Long",
      startDate: "05/2021",
      endDate: "04/2026",
      achievements: [
        "Lắp đặt, vận hành hệ realtime PCR, máy tách chiết tự động, tủ an toàn sinh học cho phòng xét nghiệm sinh học phân tử mới (an toàn sinh học cấp 2) năm 2021; trực tiếp viết SOP và đào tạo nhân sự vận hành máy.",
        "Tự thiết kế và lập trình hệ truy xuất mẫu mã vạch (Google Sheets, Apps Script), nâng công suất từ dưới 300 lên khoảng 4.000 mẫu/ngày (xét nghiệm gộp mẫu) và giảm khoảng 40 % thời gian trả kết quả nhờ thiết kế lại quy trình và bố trí đĩa; dùng làm quy trình chung cấp tỉnh trong cao điểm đại dịch; Top 50 sáng kiến HIS-COVID 2021 (Bộ Khoa học và Công nghệ).",
        "Tạo mẫu chứng dương PCR nội bộ để kiểm soát chất lượng xét nghiệm; trực tiếp làm xét nghiệm miễn dịch, PCR (viêm gan, giun đũa chó, SARS-CoV-2) và soi tươi ký sinh trùng đường ruột.",
        "Huấn luyện nhân viên y tế tuyến đầu kỹ thuật lấy mẫu trong đại dịch COVID-19; báo cáo kết quả xét nghiệm cho hệ thống ứng phó dịch cấp tỉnh khi được yêu cầu.",
      ],
    };
const sis2015: ExperienceItem = {
      company: "Các công ty phân phối vật tư xét nghiệm (ĐBSCL)",
      position: "Nhân viên kinh doanh vật tư và thiết bị xét nghiệm",
      location: "Cần Thơ",
      startDate: "2015",
      endDate: "2018",
      achievements: [
        "Song song làm xét nghiệm bán thời gian; phân tích dữ liệu bệnh viện bằng Power BI tại Bệnh viện Hoàn Mỹ Cửu Long.",
      ],
    };

const sisRdResume: ResumeData = {
  lang: "vi",
  personal: {
    name: "Nguyễn Minh Phát",
    title: "Thạc sĩ Khoa học Y khoa · Thiết kế tham số, CAD và mô phỏng stent nitinol",
    email: "minhphat1@gmail.com",
    phone: "0856 004 115",
    location: "Cần Thơ, Việt Nam",
    github: "https://github.com/kanazawahere",
    linkedin: "https://www.linkedin.com/in/phat-nguyen-9b53365a",
    website: "https://stent.agentdo.agency",
  },
  summary:
    "Thạc sĩ Khoa học Y khoa tại Đại học Kanazawa, làm ứng dụng khoa học và tự động hoá trong y tế. Trong dự án stent nitinol tự bung trên nền Open Stent Design, đã đi trọn quy trình từ thiết kế tham số, tối ưu NSGA-II, dựng CAD SolidWorks/Fusion đến mô phỏng Abaqus. Có 5 năm làm việc tại phòng xét nghiệm CDC: dựng phòng lab mới, viết SOP, vận hành hệ mã vạch khoảng 4.000 mẫu/ngày (xét nghiệm gộp mẫu) và đạt Top 50 HIS-COVID 2021. Sử dụng tiếng Anh hằng ngày và đã công bố hai bài báo quốc tế.",
  education: [
    {
      institution: "Đại học Kanazawa, Nhật Bản",
      degree: "Thạc sĩ Khoa học Y khoa (Medical Sciences) — hướng y học dự phòng và môi trường",
      location: "Kanazawa, Nhật Bản",
      startYear: "2018",
      graduationYear: "2020",
      bullets: [
        "Chương trình học và nghiên cứu bằng tiếng Anh; trực tiếp thu thập dữ liệu khám sức khoẻ cho hai nghiên cứu đã công bố quốc tế.",
        "Đồng tác giả thứ nhất (đóng góp ngang tác giả đứng tên đầu) một bài (Obesity Science & Practice, Wiley, 2021) và đồng tác giả một bài (Journal of Pain Research, 2020).",
      ],
    },
    {
      institution: "Đại học Y Dược Cần Thơ",
      degree: "Cử nhân Kỹ thuật Xét nghiệm Y học",
      location: "Cần Thơ, Việt Nam",
      startYear: "2011",
      graduationYear: "2015",
    },
  ],
  experience: [sisStent, sisOpenElis, sisSoKhcn, sisTuring, sisCdc, sis2015],
  experienceGroups: [
    { title: "Dự án nghiên cứu và kỹ thuật", items: [sisStent, sisOpenElis] },
    { title: "Kinh nghiệm công tác", items: [sisSoKhcn, sisTuring, sisCdc, sis2015], breakBefore: true },
  ],
  skills: [
    {
      category: "Thiết kế và CAD",
      items: [
        "SolidWorks (dựng vành stent bằng Wrap lên ống, xuất SLDPRT/STEP, bản vẽ cắt laser DXF/PDF)",
        "Autodesk Fusion (F3D)",
        "Thiết kế tham số bằng mã (Python, TypeScript)",
      ],
    },
    {
      category: "Mô phỏng và tối ưu",
      items: [
        "Abaqus Standard/Explicit (nitinol siêu đàn hồi; mô hình ô đặc và mô hình dầm)",
        "CalculiX",
        "Kiểm hội tụ lưới",
        "Tối ưu đa mục tiêu NSGA-II (pymoo), mặt Pareto",
        "Kiểm thử đối chiếu (golden test) giữa Python và TypeScript",
      ],
    },
    {
      category: "Tài liệu kỹ thuật tiếng Anh",
      items: [
        "Đọc và đối chiếu bài báo về FEA và mỏi stent nitinol",
        "Khuyến nghị FDA 2005 về phân tích mỏi (qua Pelton 2008)",
        "Tham khảo ASTM F2606 (uốn ba điểm)",
        "Bằng sáng chế chế tạo stent nitinol (cắt laser, nong định hình, đánh bóng điện hoá)",
        "Viết báo cáo kỹ thuật bằng tiếng Anh",
      ],
    },
    {
      category: "Quy trình phòng thí nghiệm",
      items: [
        "Viết SOP",
        "Lắp đặt và vận hành thiết bị",
        "Kiểm soát chất lượng (chứng dương nội bộ)",
        "Truy xuất mẫu bằng mã vạch",
        "An toàn sinh học cấp 2",
        "Đào tạo người dùng",
      ],
    },
    {
      category: "Phần mềm và dữ liệu",
      items: ["Python", "TypeScript", "SQL", "Google Apps Script", "Power BI", "Linux", "Git", "Tự động hoá vòng lặp kỹ thuật bằng script Python và AI"],
    },
    {
      category: "Ngôn ngữ",
      items: [
        "Tiếng Việt (bản ngữ)",
        "Tiếng Anh IELTS 6.5 — học thạc sĩ, viết bài báo quốc tế và làm việc hằng ngày với đội ở Mỹ bằng tiếng Anh",
      ],
    },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Chứng chỉ an toàn sinh học — Viện Pasteur (2021)",
    "Chứng chỉ hoàn thành Google Cloud Gen AI Academy APAC 2026, Cohort 3",
    "ORCID: 0000-0002-2706-9572",
  ],
  achievements: [
    "Top 50 sáng kiến HIS-COVID 2021 — Bộ Khoa học và Công nghệ (hồ sơ số 9)",
    "Đồng tác giả thứ nhất (đóng góp ngang tác giả đứng tên đầu): Hara A., Nguyen M. Phat, et al. \"Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents.\" Obesity Science & Practice. 2021;8(2):199–207. doi:10.1002/osp4.560",
    "Đồng tác giả: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. \"Association between serum 25-hydroxyvitamin D concentrations and chronic pain: Effects of drinking habits.\" Journal of Pain Research. 2020;13:2987–2996. doi:10.2147/JPR.S277979",
  ],
};

// SIS Việt Nam — R&D Engineer (interventional devices), ENGLISH one-page
// two-column CV. Layout from Batin's own one-page draft; claims kept to the
// approved fact set (see sisRdResume). Consistency strategy (Batin 2026-11-02):
// one thread in the summary ("applied science and automation in healthcare");
// CDC + Department of Science and Technology shown as ONE continuous block
// (transfer within Vinh Long provincial public service); stent and OpenELIS
// under Projects, not employment; Turing as a single labelled contract line;
// 2015–2018 as one line. Capacity in plates/day (never "4,000 samples");
// co-first author (contributed equally, PMC8976547); "in-silico" and
// "simulation" each once. Prose via /nha-van (NotebookLM) + humanizer pass.
const sisEnResume: ResumeData = {
  lang: "en",
  layout: "two-column",
  personal: {
    name: "Nguyen Minh Phat",
    title: "Target role: R&D Engineer, Interventional Devices",
    email: "minhphat1@gmail.com",
    phone: "+84 856 004 115",
    location: "Can Tho, Vietnam",
    website: "https://stent.agentdo.agency",
    orcid: "0000-0002-2706-9572",
    github: null,
    linkedin: null,
  },
  summary:
    "M.Sc. in Medical Sciences (Kanazawa University) working in applied science and automation in healthcare; currently developing parametric CAD and FEA workflows for stent design, with AI-assisted automation. Five years in a molecular biology laboratory; English-taught research with two international publications.",
  sectionTitles: { projects: "Projects (independent / open source)" },
  projects: [
    {
      title: "AI-Assisted Parametric CAD and FEA Pipeline — Stent Case Study (in-silico)",
      role: "Independent engineering project · stent.agentdo.agency",
      lead: "Analytical and simulation-based workflow for stent design, built on the open-source Open Stent Design project by Craig Bonsignore (CC BY-SA).",
      period: "08/2026 – present",
      url: "https://stent.agentdo.agency",
      achievements: [
        "**Model validation:** Ported the original Python formulas to TypeScript and built golden tests confirming numerical agreement to 14 significant digits.",
        "**Multi-objective optimization:** Applied NSGA-II (pymoo) to explore design trade-offs and generate Pareto fronts across five independent runs of 40 generations × 30 candidates.",
        "**Parametric CAD:** Built the CAD workflow with AI coding assistants in Autodesk Fusion and reproduced the final design in SolidWorks from the same parameters through C# and Python API scripts; CAD volume within 0.03 % of the analytical model; exported STEP, F3D, SLDPRT and DXF/PDF laser-cut drawings.",
        "**Finite element analysis:** Ran Abaqus Standard/Explicit simulations of superelastic nitinol: unit-cell crimping with mesh checks; full-stent bending, stretching and twisting (beam model); preliminary Explicit crimp.",
        "**Engineering evaluation:** Checked results against published limits (FDA 2005 fatigue guidance via Pelton 2008; ASTM F2606 referenced) and ranked geometric parameters by sensitivity to guide the next design iteration.",
        "**Verification and traceability:** Tagged every figure as source, derived or assumed; documented 14 toolchain error types and 11 detection rules; built a 3D visualization of nine stent generations.",
      ],
    },
    {
      title: "OpenELIS Vietnam — open-source laboratory information system",
      role: "Fork of OpenELIS Global 2, developed by DIGI, University of Washington",
      period: "10/2026 – present",
      achievements: [
        "Deploys and runs the fork for one private laboratory in Dong Thap, in a parallel trial since 10/2026, with a Vietnamese interface and analyser interfacing for four instruments (in trial).",
        "Contributed upstream PR #4724 (multi-architecture container images, merged 15/10/2026), with 6 further PRs open; Vietnamese Language Coordinator by invitation of DIGI, University of Washington.",
      ],
    },
  ],
  experience: [
    {
      company: "Vinh Long Province, public sector",
      position: "",
      location: "Vinh Long, Vietnam",
      startDate: "05/2021",
      endDate: "present",
      projects: [
        {
          name: "Technical Officer, Molecular Biology Laboratory | Vinh Long CDC",
          period: "05/2021 – 04/2026",
          achievements: [
            "Helped set up the new BSL-2 molecular biology laboratory: installed and ran the real-time PCR system, automated extractor and biosafety cabinet; wrote the SOPs; trained staff on the equipment.",
            "Designed and programmed a barcode traceability system (Google Sheets, Apps Script): from under 300 to about 4,000 samples per day (pooled testing); turnaround about 40 % shorter; used as the shared provincial workflow during the pandemic peak; Top 50 HIS-COVID 2021.",
            "Produced in-house PCR positive controls for quality control and trained front-line health workers in specimen collection during COVID-19.",
          ],
        },
        {
          name: "Specialist, Innovation & Digital Transformation Center | Vinh Long Department of Science and Technology",
          period: "05/2026 – present",
          achievements: [
            "Supports local businesses and startups applying AI and digital technology to operations; designs and teaches applied-AI and digital-transformation training for provincial staff.",
          ],
        },
      ],
    },
    {
      company: "Google DeepMind Gemini Personalization program (via Turing)",
      position: "",
      location: "Remote",
      startDate: "04/2026",
      endDate: "07/2026",
      dateLabel: "Contract, 04–07/2026",
      compact: true,
      achievements: [
        "Evaluated Vietnamese Gemini responses against Google quality rubrics; daily written English with a US team.",
      ],
    },
  ],
  experienceNotes: [
    { label: "Earlier", text: "Laboratory supply sales; hospital data analysis with Power BI, Mekong Delta (2015–2018)." },
  ],
  education: [
    {
      institution: "Kanazawa University, Japan",
      degree: "M.Sc. in Medical Sciences",
      location: "Kanazawa, Japan",
      startYear: "2018",
      graduationYear: "2020",
      bullets: ["Environmental and preventive medicine; programme and research conducted in English; collected health check-up data for two published studies."],
    },
    {
      institution: "Can Tho University of Medicine and Pharmacy",
      degree: "B.Sc. in Medical Laboratory Technology",
      location: "Can Tho, Vietnam",
      startYear: "2011",
      graduationYear: "2015",
    },
  ],
  skills: [
    { category: "Design & CAD", items: ["SolidWorks (Wrap onto tube, SLDPRT/STEP, laser-cut drawings DXF/PDF)", "Autodesk Fusion", "parametric design in code"] },
    { category: "FEA & optimisation", items: ["Abaqus Standard/Explicit (superelastic nitinol; solid and beam models)", "CalculiX", "mesh convergence checks", "NSGA-II (pymoo)", "Pareto fronts", "golden testing"] },
    { category: "Laboratory", items: ["SOP writing", "equipment installation and operation", "BSL-2", "real-time PCR", "in-house positive controls", "barcode traceability", "user training"] },
    { category: "Software & data", items: ["Python", "TypeScript", "SQL", "Google Apps Script", "Power BI", "Linux", "Git"] },
    { category: "Languages", items: ["English (IELTS 6.5; M.Sc. programme and research conducted in English; international publications)", "Vietnamese (native)"] },
  ],
  publications: [
    "Co-first author (contributed equally): Hara A., Nguyen M. Phat, et al. Effect of β3-adrenergic receptor gene polymorphism and lifestyle on overweight in Japanese rural residents. Obesity Science & Practice. 2021;8(2):199–207.",
    "Co-author: Suzuki K., Tsujiguchi H., Miyagi S., Nguyen M. Phat, et al. Association between serum 25-hydroxyvitamin D concentrations and chronic pain. Journal of Pain Research. 2020;13:2987–2996.",
  ],
  achievements: ["Top 50 HIS-COVID Innovations 2021 — Ministry of Science and Technology"],
  certifications: ["Biosafety certificate — Pasteur Institute (2021)", "Google Cloud Gen AI Academy APAC 2026 (Cohort 3)"],
  codingProfiles: [],
};

// iSofH — Nhân viên triển khai phần mềm ngành Y tế, Cần Thơ (dự án BV Đa khoa TP. Cần Thơ).
// Tiếng Việt, tái dùng nguyên các mục kinh nghiệm đã được Batin duyệt của bản SIS
// (sisOpenElis, sisCdc, sisSoKhcn, sisTuring, sis2015); bỏ dự án stent (không liên quan).
// Nhấn: triển khai OpenELIS (phần mềm xét nghiệm) + hệ mã vạch CDC + đào tạo người dùng.
// Câu chữ mới chỉ có tiêu đề, tóm tắt và nhóm kỹ năng, lấy từ dữ kiện đã duyệt.
const isofhCdc: ExperienceItem = {
  ...sisCdc,
  achievements: [sisCdc.achievements![1], sisCdc.achievements![0], sisCdc.achievements![3], sisCdc.achievements![2]],
};
const isofhTrienKhaiResume: ResumeData = {
  lang: "vi",
  personal: {
    name: "Nguyễn Minh Phát",
    title: "Thạc sĩ Khoa học Y khoa · Triển khai phần mềm xét nghiệm và chuyển đổi số y tế",
    email: "minhphat1@gmail.com",
    phone: "0856 004 115",
    location: "Cần Thơ, Việt Nam",
    github: "https://github.com/kanazawahere",
    linkedin: "https://www.linkedin.com/in/phat-nguyen-9b53365a",
    website: "https://github.com/DigitalVersion/OpenELIS-Vietnam",
  },
  summary:
    "Cử nhân Kỹ thuật Xét nghiệm Y học (Đại học Y Dược Cần Thơ), Thạc sĩ Khoa học Y khoa (Đại học Kanazawa, Nhật Bản). Đang triển khai phần mềm quản lý xét nghiệm OpenELIS Global 2 cho một phòng xét nghiệm tư nhân tại Đồng Tháp: cài đặt, Việt hoá giao diện, kết nối 4 máy xét nghiệm, chạy song song với phần mềm cũ. Có 5 năm tại phòng xét nghiệm CDC Vĩnh Long: tự xây và đưa vào vận hành hệ truy xuất mẫu bằng mã vạch (khoảng 4.000 mẫu/ngày, xét nghiệm gộp mẫu; Top 50 HIS-COVID 2021), viết SOP và đào tạo người dùng. Hiểu quy trình khoa xét nghiệm và bệnh viện từ phía người làm chuyên môn. Có chứng chỉ Claude Certified Architect của Anthropic (Professional và Foundations, 2026).",
  education: sisRdResume.education,
  experience: [sisOpenElis, sisSoKhcn, sisTuring, isofhCdc, sis2015],
  experienceGroups: [
    { title: "Triển khai phần mềm y tế", items: [sisOpenElis] },
    { title: "Kinh nghiệm công tác", items: [sisSoKhcn, sisTuring, isofhCdc, sis2015] },
  ],
  skills: [
    {
      category: "Triển khai phần mềm y tế",
      items: [
        "Cài đặt, cấu hình và Việt hoá phần mềm quản lý xét nghiệm (OpenELIS Global 2)",
        "Kết nối máy xét nghiệm với phần mềm",
        "Chạy song song hệ thống mới và cũ trước khi chuyển đổi",
        "Viết SOP, hướng dẫn sử dụng và đào tạo người dùng",
        "Truy xuất mẫu bằng mã vạch",
      ],
    },
    {
      category: "Chuyên môn y tế",
      items: [
        "Quy trình khoa xét nghiệm: tiếp nhận mẫu, PCR, xét nghiệm miễn dịch, kiểm soát chất lượng, trả kết quả",
        "An toàn sinh học cấp 2",
        "Phân tích dữ liệu bệnh viện bằng Power BI",
      ],
    },
    {
      category: "Kỹ thuật",
      items: ["Linux", "Docker/Podman", "SQL", "Git", "Python", "TypeScript", "Google Apps Script", "Ứng dụng AI (Claude Code, MCP) vào vận hành"],
    },
    {
      category: "Ngôn ngữ",
      items: ["Tiếng Việt (bản ngữ)", "Tiếng Anh IELTS 6.5 — đọc tài liệu kỹ thuật, làm việc hằng ngày với đội ở Mỹ"],
    },
  ],
  projects: [],
  codingProfiles: [],
  certifications: [
    "Claude Certified Architect – Professional, Anthropic (11/2026; 943 điểm, điểm đạt 720; hiệu lực tới 28/11/2027) — xác minh: credly.com/badges/04a40aa0-4afb-43f7-b844-044c563aede4",
    "Claude Certified Architect – Foundations, Anthropic (11/2026; 898 điểm, điểm đạt 720) — xác minh: credly.com/badges/a735b404-59ee-4c5f-b6ce-d6ec3eefb490",
    "Chứng chỉ an toàn sinh học — Viện Pasteur (2021)",
    "Chứng chỉ hoàn thành Google Cloud Gen AI Academy APAC 2026, Cohort 3",
  ],
  achievements: [
    "Top 50 sáng kiến HIS-COVID 2021 — Bộ Khoa học và Công nghệ (hệ truy xuất mẫu bằng mã vạch)",
    "Đóng góp mã nguồn mở cho OpenELIS Global (PR #4724 được nhận 15/10/2026); Điều phối viên tiếng Việt do DIGI – Đại học Washington mời",
    "Hai bài báo quốc tế: Obesity Science & Practice (2021, đồng tác giả thứ nhất) và Journal of Pain Research (2020)",
  ],
};

export const resumes: Record<string, ResumeData> = {
  default: defaultResume,
  // Per-job variants live here. Each key becomes a clean URL at
  // cv.agentdo.agency/<key>. Content is a full ResumeData copy (not a diff)
  // so each variant can re-order/re-emphasize projects independently.
  "interview-resources": defaultResume,
  "cdc-lab-hcmc": cdcLabResume,
  educato: educatoResume,
  "tiktok-healthcare": tiktokHealthcareResume,
  "merck-medical-advisor": merckMedicalAdvisorResume,
  "medical-engagement": medicalEngagementResume,
  "bioinformatics-bd": bioinformaticsBdResume,
  "pacific-informatics": pacificInformaticsResume,
  "molecular-researcher": molecularResearcherResume,
  "bioturing-product-specialist": bioturingProductSpecialistResume,
  "who-ethics-intern": whoEthicsInternResume,
  "abbott-science-content": abbottScienceContentResume,
  "longchau-lab-ops": longchauLabOpsResume,
  sis: sisRdResume,
  "sis-en": sisEnResume,
  "isofh-trien-khai": isofhTrienKhaiResume,
};

export const resumeData = resumes.default;

/** Finds a top-level project (e.g. "Project Name") by title. */
export function findProject(title: string) {
  return resumeData.projects.find((p) => p.title === title) ?? null;
}
