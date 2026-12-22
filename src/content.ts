// All site copy and links live here.
export const profile = {
  name: 'Bobby Ramisetty',
  title: 'Python Full-Stack & GenAI Engineer',
  location: 'Hyderabad, India',
  pitch: 'I build AI investigation platforms for law enforcement and government, from backend to React UI.',
  summary:
    'Python Full-Stack & GenAI Engineer with 1+ year delivering production AI for law enforcement and government. Builds RAG chatbots, LangGraph agents and computer-vision systems end to end, from backend to React UI. Takes full ownership, learns fast, and cares about software that works reliably in the real world.',
  email: 'bobby820004@gmail.com',
  github: 'https://github.com/BobbyRamisetty',
  linkedin: 'https://www.linkedin.com/in/ramisetty-bobby',
  resume: '', // TODO: add the PDF to public/ and put its file name here, e.g. 'resume.pdf'
  photo: '', // TODO: add an image to public/ and put its file name here, e.g. 'photo.jpg'
  phone: '', // TODO: optional; anything here is public
}

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'impact', label: 'Impact' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

// Each tagline phrase lights up its own cluster of labels in the hero graph.
export const taglines = [
  { phrase: 'RAG chatbots', nodes: ['vLLM', 'Qdrant', 'Hybrid search', 'Ollama', 'RAG'] },
  { phrase: 'LangGraph agents', nodes: ['LangGraph', 'Tool calling', 'LangChain', 'JWT/RBAC', 'LLMs'] },
  { phrase: 'computer-vision systems', nodes: ['YOLOv8', 'SCRFD', 'ArcFace', 'AdaFace', 'FAISS'] },
  { phrase: 'end to end', nodes: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'RabbitMQ'] },
]

export const facts = [
  { label: 'Now', value: 'Python Full Stack Developer at Pinaca Technologies, since Aug 2025' },
  { label: 'Building', value: 'Social Media, Dark Web and OSINT intelligence modules' },
  { label: 'Studied', value: 'B.Tech in Electronics and Communication Engineering, 2020 to 2024' },
]

export type ProjectId = 'investigation' | 'arrivo' | 'government'

export const projects: {
  id: ProjectId
  title: string
  short: string
  context: string
  flow?: string[]
  highlights: string[]
  tags: string[]
}[] = [
  {
    id: 'investigation',
    title: 'AI-Driven Investigation & Intelligence Platform',
    short: 'Investigation platform',
    context: 'Pinaca Technologies, Aug 2025 to present. On-premises, air-gapped platform for law enforcement.',
    highlights: [
      'Bank-agnostic statement parser: any bank or format via layout extraction, OCR and LLM column mapping, with running-balance validation that flags every mismatch.',
      'Fund-flow cycle detection (DFS), ArangoDB money-trail graphs and mule-account risk scoring.',
      'RAG chatbot on self-hosted vLLM: hybrid search plus a LangGraph tool-calling agent.',
      'Ingestion and parsing pipelines for bank statements, telecom CDR/IPDR/tower dumps and large PDFs.',
      'Face and speaker search (ArcFace, ECAPA, Qdrant), deepfake detection and JWT/TOTP/RBAC.',
      'Building the Social Media, Dark Web and OSINT intelligence modules.',
      'React micro-frontend shell with Module Federation, RTK Query and role-based route guards.',
    ],
    tags: ['FastAPI', 'vLLM', 'LangGraph', 'RAG', 'Qdrant', 'ArangoDB', 'ONNX', 'React'],
  },
  {
    id: 'arrivo',
    title: 'Arrivo: CCTV Face Recognition & Attendance',
    short: 'Arrivo',
    context: 'Self-hosted, real-time attendance from CCTV streams.',
    flow: ['CCTV stream', 'YOLOv8x person detection', 'SCRFD face detection', '3-model embeddings', 'FAISS search', 'Attendance'],
    highlights: [
      'Cut face-detection latency 4.4× using fixed-shape 320×320 ONNX inputs that avoid cuDNN re-planning.',
      '3-model face-embedding ensemble (AdaFace, ArcFace) with FAISS search and veto voting, designed for zero false positives.',
      'Real-time CCTV pipeline end to end: FastAPI, ONNX Runtime (CUDA), YOLOv8x and SCRFD.',
    ],
    tags: ['FastAPI', 'ONNX Runtime', 'YOLOv8', 'FAISS', 'Computer Vision'],
  },
  {
    id: 'government',
    title: 'Public-Sector Health, Leasing & Cyber-Crime Platforms',
    short: 'Public-sector platforms',
    context: 'Five systems for public bodies, described by what they do.',
    flow: ['Medical textbook', 'PyMuPDF extraction', 'MiniLM embeddings', 'Qdrant search', 'Gemma 3 12B', 'Cited answer'],
    highlights: [
      'Assistant for doctors that answers from medical textbooks and cites its sources: RAG with PyMuPDF, MiniLM, Qdrant and Gemma 3 12B via Ollama.',
      'Child nutrition monitoring that classifies malnutrition using WHO tables, with dashboards and a 727-village heatmap (Flask, MongoDB).',
      'Also X-ray reporting (DICOM), public lease management (PostgreSQL) and cyber-fraud intelligence (FastAPI).',
    ],
    tags: ['RAG', 'Ollama', 'Flask', 'MongoDB', 'Leaflet', 'DICOM'],
  },
]

const I = 'investigation'
const A = 'arrivo'
const G = 'government'

// usedIn is only filled where the résumé names the skill in that project.
export const skills: { group: string; items: { name: string; usedIn?: ProjectId[] }[] }[] = [
  {
    group: 'AI/ML & GenAI',
    items: [
      { name: 'LLMs (vLLM, Ollama)', usedIn: [I, G] },
      { name: 'RAG', usedIn: [I, G] },
      { name: 'LangChain' },
      { name: 'LangGraph', usedIn: [I] },
      { name: 'AI Agents', usedIn: [I] },
      { name: 'Vector Search', usedIn: [I, A, G] },
      { name: 'PyTorch' },
      { name: 'ONNX', usedIn: [I, A] },
      { name: 'OpenCV' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'FastAPI', usedIn: [I, A, G] },
      { name: 'Flask', usedIn: [G] },
      { name: 'REST APIs' },
      { name: 'Microservices', usedIn: [I] },
      { name: 'Pydantic' },
      { name: 'SQLAlchemy', usedIn: [G] },
      { name: 'Alembic', usedIn: [G] },
      { name: 'JWT/RBAC', usedIn: [I, G] },
    ],
  },
  {
    group: 'Data & Storage',
    items: [
      { name: 'PostgreSQL', usedIn: [I, G] },
      { name: 'MongoDB', usedIn: [G] },
      { name: 'Redis' },
      { name: 'Elasticsearch' },
      { name: 'Qdrant', usedIn: [I, G] },
      { name: 'ArangoDB', usedIn: [I] },
      { name: 'MinIO', usedIn: [G] },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React.js', usedIn: [I, G] },
      { name: 'Redux Toolkit', usedIn: [G] },
      { name: 'RTK Query', usedIn: [I] },
      { name: 'Module Federation', usedIn: [I] },
      { name: 'Tailwind CSS' },
      { name: 'Leaflet', usedIn: [G] },
    ],
  },
  {
    group: 'DevOps & Messaging',
    items: [
      { name: 'Docker', usedIn: [I, A] },
      { name: 'Docker Compose', usedIn: [I] },
      { name: 'Traefik' },
      { name: 'Git' },
      { name: 'CI/CD' },
      { name: 'RabbitMQ', usedIn: [I] },
      { name: 'Linux' },
    ],
  },
  {
    group: 'Languages',
    items: [{ name: 'Python', usedIn: [I, A, G] }, { name: 'SQL' }, { name: 'JavaScript' }, { name: 'TypeScript', usedIn: [G] }],
  },
]
