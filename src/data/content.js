// ============================================================
// Editable portfolio content — change text/links here and the
// site updates. (Converted exactly from the built portfolio.)
// ============================================================

export const PORTRAIT_URL = '/portrait.jpg';

export const LINKS = {
  github: 'https://github.com/Atharv3808',
  linkedin: 'https://www.linkedin.com/in/atharv-shinde5',
  resume: '/resume.pdf',
  email: 'atharvshinde3808@gmail.com',
};

export const STATS = [
  { cls: 's-violet', val: '70%', desc: 'Processing-time reduction via intelligent automation' },
  { cls: 's-lime', val: '20+', desc: 'APIs integrated into production' },
  { cls: 's-amber', val: '1st', desc: 'Place — Shark Hunt 2.0 hackathon' },
  { cls: 's-teal', val: '7.66', desc: 'CGPA — B.Tech Computer Science' },
];

export const EXPERIENCE = [
  {
    when: 'Dec 2025 — Jun 2026',
    role: 'AI Developer Intern',
    org: 'Markytics AI',
    summary:
      'Developed AI-driven backend systems using Python and Django to automate workflow processing and business operations. Implemented speech-to-text and NLP-based calling solutions for automated AI interactions and data handling, and optimised real-time execution by engineering backend APIs for AI model integration and orchestrating cloud-based deployments.',
    tech: ['Python', 'Django', 'Speech-to-Text', 'NLP', 'REST APIs', 'Cloud Deployment'],
    current: false,
  },
  {
    when: 'Jan 2025 — Present',
    role: 'AI Developer (Freelancing)',
    org: 'Next Innovations Pvt. Ltd.',
    summary:
      'Developed an AI-powered Telegram bot for text-to-video generation using Python, Flask APIs, OpenCV and deep learning. Integrated AI models through backend APIs and deployed cloud-based services for real-time performance, with database-driven logic, prompt engineering workflows and bot interaction design for dynamic user responses.',
    tech: ['Python', 'Flask APIs', 'OpenCV', 'Deep Learning', 'Prompt Engineering'],
    current: true,
  },
];

export const FOCUS_AREAS = [
  'Generative AI',
  'AI Agents',
  'LLM Applications',
  'AI SaaS Platforms',
  'OCR Systems',
  'Intelligent Surveillance',
  'Automation Tooling',
  'Full-stack Products',
];

export const CERTIFICATIONS = [
  ['Microsoft Certified: Azure AI Fundamentals', 'Microsoft'],
  ['Data Science Foundations Certification', 'Certification'],
  ['Data Analytics & Visualization Job Simulation', 'Accenture North America'],
  ['Data Analytics Job Simulation', 'Deloitte Australia'],
];

export const CAPS = [
  ["Generative AI","Production GenAI features, from prompt to deployed product."],
  ["LLM Applications","LLM-powered apps with real users, APIs and guardrails."],
  ["AI Agents","Agentic workflows with LangGraph, CrewAI and MCP."],
  ["LangChain","Chains, tools and retrieval pipelines wired end-to-end."],
  ["Prompt Engineering","Prompts tuned for reliability, not just demos."],
  ["RAG","Knowledge-grounded answers over your own documents."],
  ["OCR","Scanned paper in, structured data out."],
  ["Computer Vision","Detection, recognition and real-time monitoring."],
  ["NLP","Speech-to-text and language understanding in production."]
];
export const TOOLKIT = [
  ["AI / ML",["Generative AI","AI Agents","LLM Applications","RAG","Prompt Engineering","LangChain","LangGraph","MCP","CrewAI","OCR","Computer Vision","NLP","Deep Learning","TensorFlow"]],
  ["Backend",["Python","Django","FastAPI","Flask","REST APIs","JWT Authentication"]],
  ["Frontend",["React","TypeScript","JavaScript","Tailwind CSS","Next.js","Node.js","HTML","CSS"]],
  ["Databases",["PostgreSQL","MySQL","SQL","Redis","Firebase"]],
  ["Cloud & DevOps",["AWS","Docker","Git","Linux"]],
  ["Data & Automation",["Pandas","NumPy","Data Warehousing","N8N"]],
  ["Core CS",["Data Structures","Algorithms","OOP","DBMS","API Integration","Real-Time Systems"]]
];
export const PROJECTS = {
  botman:{
    title:"Botman", kicker:"WORK.01 / Full-stack · RAG", color:"#6C4CF1",
    meta:["Full-stack","RAG","Chatbot builder"],
    overview:"Botman is a full-stack, LLM-powered chatbot builder. Upload a knowledge base, and Botman ingests it with embeddings into FAISS/ChromaDB vector search, then hands you a branded chatbot widget you can deploy on any site — answers grounded in your documents, not hallucinated.",
    art:'<span class="art art-botman" style="display:block" aria-hidden="true"> <span class="ghost">01</span> <svg class="wires" viewBox="0 0 600 450" preserveAspectRatio="none"><path class="wire" d="M205 105 C 275 95, 305 130, 335 165"/><path class="wire" d="M205 185 C 270 190, 300 205, 335 220"/><path class="wire" d="M150 300 C 235 305, 285 275, 335 255"/></svg> <span class="doc"><b class="meta">Knowledge base</b><i></i><i></i><i></i><i></i></span> <span class="chunks"><span class="chunk"><i></i><i></i><i></i></span><span class="chunk"><i></i><i></i><i></i></span><span class="chunk"><i></i><i></i><i></i></span></span> <span class="chunk-label">Chunks</span> <span class="embed"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></span> <span class="embed-label">Embeddings</span> <span class="flowdot f1"></span><span class="flowdot f2"></span><span class="flowdot f3"></span> <span class="widget"> <span class="widget-head" style="display:flex"><span>Botman</span><span class="online">Online</span></span> <span class="bubble b1" style="display:block">What are your support hours?</span> <span class="typing" style="display:flex"><span></span><span></span><span></span></span> <span class="bubble b2" style="display:block">Grounded answer, from your docs ✓</span> </span> <span class="stackrow"><span>React</span><span>Django</span><span>FAISS</span><span class="art-tag">RAG · Ingestion · Widget</span></span> </span>',
    sections:[
      ["The problem","Businesses sit on documents full of answers, but visitors still can't get a straight reply. Generic chatbots guess; support teams drown in repeat questions."],
      ["The approach","A full-stack platform built with Python, Django, React and Firebase: authenticate, upload a knowledge base, and Botman runs RAG-based document ingestion — embeddings stored for FAISS/ChromaDB vector search — so every response is retrieved from, and grounded in, the source material. AI workflow pipelines handle multi-user chatbot management and real-time response handling."],
      ["What it does",["Authentication and multi-user management","Knowledge-base uploads with RAG ingestion — embeddings + FAISS/ChromaDB vector search","AI responses grounded in uploaded documents","Branded deployment widgets for any website","Scalable APIs and real-time responses"]],
      ["The stack",["Python","Django","React","Firebase","RAG","Embeddings","FAISS / ChromaDB"]]
    ], next:"orchestration"
  },
  orchestration:{
    title:"AI Orchestration Platform", kicker:"WORK.02 / AI Agents · Orchestration", color:"#22B8A6",
    meta:["AI Agents","Orchestration","Multi-step workflows"],
    overview:"A platform for managing LLMs, AI agents, tools and multi-step workflows in one place — so complex AI behaviour can be composed, routed and executed through clean APIs instead of tangled one-off integrations.",
    art:'<span class="art art-orch" style="display:block" aria-hidden="true"> <span class="ghost">02</span> <svg class="wires" viewBox="0 0 600 450" preserveAspectRatio="none"><path class="wire dark" d="M300 202 L110 82"/><path class="wire dark" d="M300 202 L490 82"/><path class="wire dark" d="M300 202 L110 322"/><path class="wire dark" d="M300 202 L490 322"/></svg> <span class="orbit-wrap"><span class="orbit-ring"></span><span class="orbit-ring inner"></span><span class="packet-orbit"><span class="packet"></span><span class="packet p2"></span></span><span class="packet-orbit slow"><span class="packet"></span></span></span> <span class="pulse"></span><span class="pulse p2"></span> <span class="node n1">LLMs <b class="tick">✓</b></span> <span class="node n2">AI Agents <b class="tick">✓</b></span> <span class="node n3">Tools <b class="tick">✓</b></span> <span class="node n4">Workflows <b class="tick">✓</b></span> <span class="hub">Orchestrator</span> <span class="stackrow"><span>Python</span><span>Django</span><span>REST APIs</span><span class="art-tag">Route · Coordinate · Execute</span></span> </span>',
    sections:[
      ["The problem","As AI features grow, LLMs, agents and tools multiply — and wiring them together ad hoc makes multi-step workflows brittle, hard to route and harder to scale."],
      ["The approach","A scalable backend built with Python, Django and REST APIs that sits between applications and AI services: workflows are defined once, then executed, coordinated and routed through the platform."],
      ["What it does",["Manages LLMs, AI agents, tools and multi-step workflows","APIs for workflow execution","Agent coordination across steps","Task routing to the right model or tool","AI service integration behind one API surface"]],
      ["The stack",["Python","Django","REST APIs","AI Agents","LLMs"]]
    ], next:"ocr"
  },
  ocr:{
    title:"AI OCR & Document Processing", kicker:"WORK.03 / OCR · Document AI", color:"#FFB43A",
    meta:["OCR","Document AI","Extraction pipeline"],
    overview:"An OCR pipeline that turns scanned documents into structured, usable data. Documents are preprocessed, recognised and extracted into clean fields — served through file-upload APIs with real-time results.",
    art:'<span class="art art-ocr" style="display:block" aria-hidden="true"> <span class="ghost">03</span> <svg class="wires" viewBox="0 0 600 450" preserveAspectRatio="none"><path class="wire dark" d="M292 105 C 325 105, 335 100, 360 100"/><path class="wire dark" d="M292 185 C 325 185, 335 180, 360 180"/><path class="wire dark" d="M292 265 C 325 265, 335 300, 360 310"/></svg> <span class="scan"><b class="meta">Scanned document</b><i></i><i class="hl-line m"></i><i class="s"></i><i></i><i class="hl-line"></i><i class="m"></i><i class="s"></i></span> <span class="beam"></span> <span class="fields"> <span class="field" style="display:block"><b>Name</b>Extracted ✓</span> <span class="field" style="display:block"><b>Date</b>Extracted ✓</span> <span class="field" style="display:block"><b>Total</b>Extracted ✓</span> </span> <span class="json" style="display:block">{ <b>"fields"</b>: [name, date, total],<br>&nbsp;&nbsp;<b>"status"</b>: "structured ✓" }</span> <span class="stackrow"><span>Python</span><span>OpenCV</span><span>Tesseract</span><span class="art-tag">Scan → Structure</span></span> </span>',
    sections:[
      ["The problem","Scanned documents lock valuable data inside images. Manual entry is slow and error-prone, and raw OCR text alone isn't structured enough to use."],
      ["The approach","Preprocess the scan with OpenCV, recognise text with Tesseract, then extract it into structured fields — exposed as file-upload APIs so any system can plug in."],
      ["What it does",["Image preprocessing for cleaner recognition","Text recognition from scanned documents","Structured data extraction into fields","File-upload APIs","Real-time results"]],
      ["The stack",["Python","OpenCV","Tesseract"]]
    ], next:"surveillance"
  },
  surveillance:{
    title:"AI Examination Surveillance", kicker:"WORK.04 / Computer Vision", color:"#C8F04B",
    meta:["Computer Vision","Real-time monitoring","Alerts"],
    overview:"A computer-vision system that watches examination halls in real time — recognising faces, detecting suspicious behaviour, raising alerts the moment something looks off, and storing evidence for review.",
    art:'<span class="art art-surv" style="display:block" aria-hidden="true"> <span class="ghost">04</span> <span class="cam"> <span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span> <span class="seats"><span class="seat"></span><span class="seat hot"></span><span class="seat"></span><span class="seat"></span><span class="seat"></span><span class="seat"></span><span class="seat"></span><span class="seat"></span><span class="seat"></span><span class="seat"></span><span class="seat"></span><span class="seat"></span></span> <span class="track"><span>FACE ✓</span></span> <span class="rec">REC · LIVE</span> <span class="cam-tag">Behaviour watch</span> <span class="alert">⚠ Suspicious activity flagged</span> </span> <span class="stackrow"><span>Python</span><span>OpenCV</span><span>Real-time</span><span class="art-tag">Face match · Alerts · Evidence</span></span> </span>',
    sections:[
      ["The problem","Invigilators can't watch every candidate at once, and malpractice is easy to miss in a crowded hall — with no evidence trail afterwards."],
      ["The approach","Python and OpenCV process the live feed: facial recognition verifies who is seated, behaviour detection flags suspicious activity, and alerts fire in real time with evidence stored."],
      ["What it does",["Facial recognition of candidates","Suspicious-behaviour detection","Real-time monitoring","Instant alerts","Evidence storage for review"]],
      ["The stack",["Python","OpenCV"]]
    ], next:"botman"
  }
};
