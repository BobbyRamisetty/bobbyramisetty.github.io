import type { ProjectId } from './projects'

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

// Oldest first; the last one is highlighted as the present.
export const timeline = [
  { when: '2020', what: 'Started a B.Tech in Electronics and Communication Engineering' },
  { when: '2024', what: 'Graduated' },
  { when: 'Aug 2025', what: 'Joined Pinaca Technologies as a Python Full Stack Developer' },
  { when: 'Now', what: 'Building Social Media, Dark Web and OSINT intelligence modules' },
]

// What "end to end" covers, in the order data moves through a system.
export const layers = [
  { name: 'Data pipelines', detail: 'Parsing, OCR, queues' },
  { name: 'Backend', detail: 'FastAPI, Flask, SQL' },
  { name: 'AI', detail: 'RAG, agents, vision' },
  { name: 'React UI', detail: 'Dashboards, maps, chat' },
]

// usedIn lists the projects built with each skill.
export const skills: { group: string; items: { name: string; usedIn?: ProjectId[] }[] }[] = [
  {
    group: 'AI/ML & GenAI',
    items: [
      { name: 'LLMs (vLLM, Ollama)', usedIn: ['investigation', 'medical'] },
      { name: 'RAG', usedIn: ['investigation', 'medical'] },
      { name: 'LangChain', usedIn: ['investigation', 'medical'] },
      { name: 'LangGraph', usedIn: ['investigation'] },
      { name: 'AI Agents', usedIn: ['investigation'] },
      { name: 'Vector Search', usedIn: ['investigation', 'arrivo', 'medical'] },
      { name: 'PyTorch', usedIn: ['investigation'] },
      { name: 'ONNX', usedIn: ['investigation', 'arrivo'] },
      { name: 'OpenCV', usedIn: ['arrivo'] },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'FastAPI', usedIn: ['investigation', 'arrivo', 'medical', 'resources', 'fraud'] },
      { name: 'Flask', usedIn: ['medical', 'nutrition', 'radiology'] },
      { name: 'REST APIs', usedIn: ['investigation', 'arrivo', 'medical', 'nutrition', 'radiology', 'resources', 'fraud'] },
      { name: 'Microservices', usedIn: ['investigation'] },
      { name: 'Pydantic', usedIn: ['investigation', 'arrivo', 'resources', 'fraud'] },
      { name: 'SQLAlchemy', usedIn: ['resources'] },
      { name: 'Alembic', usedIn: ['resources'] },
      { name: 'JWT/RBAC', usedIn: ['investigation', 'medical', 'nutrition', 'radiology', 'resources'] },
    ],
  },
  {
    group: 'Data & Storage',
    items: [
      { name: 'PostgreSQL', usedIn: ['investigation', 'resources'] },
      { name: 'MongoDB', usedIn: ['investigation', 'medical', 'nutrition', 'radiology', 'fraud'] },
      { name: 'Redis', usedIn: ['investigation'] },
      { name: 'Elasticsearch', usedIn: ['investigation'] },
      { name: 'Qdrant', usedIn: ['investigation', 'medical'] },
      { name: 'ArangoDB', usedIn: ['investigation'] },
      { name: 'MinIO', usedIn: ['investigation', 'medical'] },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React.js', usedIn: ['investigation', 'medical', 'nutrition', 'radiology', 'resources', 'fraud'] },
      { name: 'Redux Toolkit', usedIn: ['investigation', 'resources'] },
      { name: 'RTK Query', usedIn: ['investigation'] },
      { name: 'Module Federation', usedIn: ['investigation'] },
      { name: 'Tailwind CSS', usedIn: ['investigation', 'medical', 'radiology', 'resources', 'fraud'] },
      { name: 'Leaflet', usedIn: ['investigation', 'nutrition', 'resources'] },
    ],
  },
  {
    group: 'DevOps & Messaging',
    items: [
      { name: 'Docker', usedIn: ['investigation', 'arrivo', 'medical', 'nutrition', 'radiology', 'resources', 'fraud'] },
      { name: 'Docker Compose', usedIn: ['investigation', 'arrivo', 'medical', 'fraud'] },
      { name: 'Traefik', usedIn: ['investigation'] },
      { name: 'Git' },
      { name: 'CI/CD', usedIn: ['resources'] },
      { name: 'RabbitMQ', usedIn: ['investigation'] },
      { name: 'Linux' },
    ],
  },
  {
    group: 'Languages',
    items: [
      { name: 'Python', usedIn: ['investigation', 'arrivo', 'medical', 'nutrition', 'radiology', 'resources', 'fraud'] },
      { name: 'SQL', usedIn: ['investigation', 'arrivo', 'resources'] },
      { name: 'JavaScript', usedIn: ['investigation', 'arrivo', 'medical', 'nutrition', 'radiology', 'resources'] },
      { name: 'TypeScript', usedIn: ['fraud'] },
    ],
  },
]
