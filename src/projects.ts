// Case studies. Keep these free of client, agency, place and internal product names.
export type ProjectId = 'investigation' | 'arrivo' | 'medical' | 'nutrition' | 'radiology' | 'resources' | 'fraud'

export type Project = {
  id: ProjectId
  title: string
  short: string
  role: string
  summary: string
  problem: string
  flow: string[]
  // `short` is the label on the featured cards.
  results: { value: string; label: string; short?: string }[]
  challenges: { problem: string; solution: string }[]
  also: string[]
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 'investigation',
    title: 'AI-Driven Investigation & Intelligence Platform',
    short: 'Investigation platform',
    role: 'My main work at Pinaca Technologies, Aug 2025 to present. I designed and built the statement parser, and co-built the telecom, chat and security features.',
    summary:
      'An on-premises, air-gapped platform where law-enforcement teams turn bank statements, call records and documents into linked, searchable evidence.',
    problem:
      'Evidence arrives in dozens of formats and used to be worked through by hand in spreadsheets. Nothing can leave the building, so every model has to run on local servers.',
    flow: ['Upload any statement', 'Find columns by layout', 'LLM maps columns once', 'Python converts rows', 'Balance check', 'Money-trail graph'],
    results: [
      { value: '39,822', label: 'benchmark transactions, all matching the validated results', short: 'transactions matched' },
      { value: '76 of 76', label: 'test statements passed, from about 15 banks', short: 'statements passed' },
    ],
    challenges: [
      {
        problem: 'Every bank lays out its statement differently.',
        solution:
          'A layout reader finds the columns from word positions, and the LLM maps them once per document. New banks need no new code.',
      },
      {
        problem: 'A language model can invent numbers.',
        solution:
          'The model never writes an amount. Python converts each row, and opening balance plus credits minus debits must equal the closing balance. Anything that fails goes to a person.',
      },
      {
        problem: 'Scanned pages are read unreliably.',
        solution: 'Each scan gets two independent readings, and the one that balances is kept.',
      },
      {
        problem: 'Every telecom operator uses its own file format.',
        solution: 'The headers identify the format, records are mapped to one schema, and PostgreSQL COPY loads them in bulk.',
      },
      {
        problem: 'An investigation chatbot must not guess.',
        solution:
          'A LangGraph agent answers from hybrid search and database tools, and only sees what that user is allowed to see.',
      },
    ],
    also: [
      'Fund-flow cycle detection (DFS), ArangoDB money-trail graphs and mule-account risk scoring.',
      'Face and speaker search (ArcFace, ECAPA, Qdrant) and deepfake detection.',
      'OCR for large PDFs that can resume where it stopped, including legacy Hindi fonts.',
      'React micro-frontend shell with Module Federation, RTK Query and role-based route guards.',
      'Now building the Social Media, Dark Web and OSINT intelligence modules.',
    ],
    tags: ['FastAPI', 'vLLM', 'LangGraph', 'RAG', 'Qdrant', 'ArangoDB', 'ONNX', 'React'],
  },
  {
    id: 'arrivo',
    title: 'Arrivo: CCTV Face Recognition & Attendance',
    short: 'Arrivo',
    role: 'A personal project. I designed and built the complete system.',
    summary: 'My personal project. It recognises enrolled members on existing CCTV cameras, logs attendance, and asks staff when it is not sure.',
    problem:
      'Overhead cameras give tiny, blurred faces. Logging the wrong person is worse than missing someone, so the system has to know when not to decide.',
    flow: ['CCTV stream', 'YOLOv8x finds people', 'SCRFD finds the face', '3 models compare it', 'All agree, or ask staff', 'Attendance logged'],
    results: [
      { value: '4.4×', label: 'faster face stage: 237 ms down to 54 ms a frame', short: 'faster face detection' },
      { value: '4 to 12 px', label: 'between the eyes on the faces it works with', short: 'between the eyes' },
      { value: '3 of 3', label: 'models must agree before a name is logged' },
    ],
    challenges: [
      {
        problem: 'Faces are too small for a normal detector.',
        solution: 'Find the person first, crop the head, and enlarge it onto a fixed 320×320 canvas before looking for a face.',
      },
      {
        problem: 'Changing input sizes slowed the GPU down.',
        solution: 'A fixed input shape stops cuDNN re-planning on every frame, which made the face stage 4.4× faster.',
      },
      {
        problem: 'Look-alikes can fool a single model.',
        solution: 'AdaFace and two ArcFace models vote, and any one can veto. It is designed for zero false positives.',
      },
      {
        problem: 'A name can flicker from frame to frame.',
        solution: 'Evidence is pooled over a person’s whole walk, weighted by image quality, so there is one decision per walk.',
      },
      {
        problem: 'Enrolment photos look nothing like CCTV.',
        solution: 'Staff confirmations teach the system how each member looks on the real camera, and any of them can be undone.',
      },
    ],
    also: [
      'Runs around the clock: streams reconnect by themselves and stalled cameras are reported.',
      'Live staff dashboard, non-member alerts, CSV export and a full audit log.',
      'Replaced a slow O(n²) review query with a window function.',
    ],
    tags: ['FastAPI', 'ONNX Runtime', 'YOLOv8', 'FAISS', 'OpenCV', 'Docker'],
  },
  {
    id: 'medical',
    title: 'Medical assistant for doctors',
    short: 'Medical assistant',
    role: 'I worked on this as a team member, on the textbook RAG pipeline and backend services.',
    summary: 'Answers clinical questions from uploaded textbooks, cites the page, and runs on a self-hosted model.',
    problem:
      'Doctors need quick answers they can check, taken from trusted books and not the open internet, with their data kept on local servers.',
    flow: ['Medical textbook', 'PyMuPDF reads each page', 'MiniLM embeddings', 'Qdrant search', 'Gemma 3 12B', 'Answer with sources'],
    results: [
      { value: 'Top 5', label: 'passages retrieved for each question' },
      { value: '0.4', label: 'minimum similarity before a passage is used' },
      { value: '512', label: 'characters at most per passage, each with its page number' },
    ],
    challenges: [
      {
        problem: 'A model will answer confidently even without a source.',
        solution: 'Weak matches are dropped, off-topic questions are refused, and answers with no source are flagged.',
      },
      {
        problem: 'Textbook files are huge and connections drop.',
        solution: 'Resumable uploads go straight to MinIO and continue from where they stopped.',
      },
      {
        problem: 'Local models take time to answer.',
        solution: 'Answers stream into the chat as they are written.',
      },
    ],
    also: ['Flowcharts inside answers and regional-language translation.', 'Role-based access and saved chat history.'],
    tags: ['RAG', 'Ollama', 'Qdrant', 'FastAPI', 'Flask', 'React'],
  },
  {
    id: 'nutrition',
    title: 'Child nutrition monitoring',
    short: 'Nutrition monitoring',
    role: 'I worked on this as a team member, on the platform and its village heatmap.',
    summary: 'Turns field spreadsheets into early warnings, down to a single village.',
    problem:
      'Height and weight records sat in scattered spreadsheets. Officials could not easily see which villages, or which children, needed help first.',
    flow: ['Excel or CSV records', 'Match existing children', 'Classify by WHO tables', 'Pre-computed totals', 'Dashboards and heatmap'],
    results: [
      { value: '727', label: 'villages on one interactive heatmap' },
      { value: '7', label: 'official roles, each with its own view' },
    ],
    challenges: [
      {
        problem: 'Records often have no reliable ID.',
        solution: 'Children are matched on a combination of fields, so a new upload adds to their history and avoids duplicates.',
      },
      {
        problem: 'Totals over years of history are slow.',
        solution: 'Counts are computed when data is saved, so dashboards read small, ready-made summaries.',
      },
      {
        problem: 'Hundreds of village shapes are heavy to draw.',
        solution: 'The map is created once and only the filtered village layer is redrawn.',
      },
    ],
    also: ['Lists the children who have stayed malnourished longest.', 'Excel exports grouped by month.'],
    tags: ['Flask', 'MongoDB', 'pandas', 'React', 'Leaflet'],
  },
  {
    id: 'radiology',
    title: 'X-ray reporting',
    short: 'X-ray reporting',
    role: 'I worked on this as a team member.',
    summary: 'Opens medical scans in the browser and pairs them with a structured AI-generated report.',
    problem: 'Medical scans use a special format that browsers cannot show, and the same scan is often uploaded more than once.',
    flow: ['DICOM scan', 'Windowed in the browser', 'AI report service', 'Duplicate check', 'Patient timeline'],
    results: [],
    challenges: [
      {
        problem: 'Raw scans look black or washed out.',
        solution: 'The browser reads the DICOM file and applies its brightness window to produce a clear image.',
      },
      {
        problem: 'Two people upload the same scan.',
        solution: 'Each image’s unique ID is checked, so it is stored once and both people can see it.',
      },
      {
        problem: 'The report service can be slow or offline.',
        solution: 'The scan is saved either way, and the report can be generated again later.',
      },
    ],
    also: ['Each role sees only its own patients, with search and paging in one query.'],
    tags: ['DICOM', 'React', 'Flask', 'MongoDB'],
  },
  {
    id: 'resources',
    title: 'Public resource management',
    short: 'Resource management',
    role: 'I worked on this as a team member.',
    summary: 'Replaces one very wide spreadsheet with clean records, maps, dashboards and approvals.',
    problem: 'Records for public resources lived in one large spreadsheet, with no approval step and no history of changes.',
    flow: ['Source spreadsheet', 'Clean and validate', 'PostgreSQL', 'Request a change', 'Approve or reject'],
    results: [],
    challenges: [
      {
        problem: 'Staff edits need a second pair of eyes.',
        solution: 'Each edit becomes a request that shows old and new values, and an admin approves or rejects it.',
      },
      {
        problem: 'The source spreadsheet was messy.',
        solution: 'The import cleans headers, dates and numbers, and reports problems row by row.',
      },
    ],
    also: ['Interactive map and dashboards.'],
    tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Redux Toolkit', 'Leaflet'],
  },
  {
    id: 'fraud',
    title: 'Cyber-fraud intelligence',
    short: 'Cyber-fraud intelligence',
    role: 'I contributed to data ingestion and dashboards.',
    summary: 'Brings scattered scam indicators into one place and shows how they connect.',
    problem: 'Payment IDs, bank accounts, crypto wallets and messages linked to scams are spread across many sources with different formats.',
    flow: ['Scraped sources', 'One shared format', 'Extract entities', 'Link shared details', 'Fraud-network view'],
    results: [],
    challenges: [
      {
        problem: 'Every source sends data in its own shape.',
        solution: 'An async FastAPI service converts each feed to one format and pulls out phone numbers, emails and links.',
      },
      {
        problem: 'The same item arrives again and again.',
        solution: 'Records are updated in place, so repeated collection does not inflate the counts.',
      },
      {
        problem: 'Large networks become unreadable.',
        solution: 'The graph opens outward one level at a time, with related accounts grouped together.',
      },
    ],
    also: ['React and TypeScript dashboards with search and export.'],
    tags: ['FastAPI', 'MongoDB', 'TypeScript', 'React'],
  },
]
