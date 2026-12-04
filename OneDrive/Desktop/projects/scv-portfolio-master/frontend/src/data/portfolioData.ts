export type ProjectCategory = 'AI / ML' | 'Computer Vision' | 'Full-Stack' | 'IoT / Hardware'

export interface ArchitectureNode {
  id: string
  label: string
  tech: string
  detail: string
}

export interface ProjectItem {
  id: number
  slug: string
  title: string
  subtitle: string
  category: ProjectCategory
  description: string
  problem: string
  solution: string
  impact: string[]
  metrics: { label: string; value: string }[]
  techStack: string[]
  githubUrl: string
  liveUrl: string | null
  image: string | null
  galleryImages?: string[]
  featured?: boolean
  gridSpan?: string
  gradient?: string
  interactiveDemo?: 'museai' | 'nexus'
  architecture: ArchitectureNode[]
}

export const BENTO_PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: 'askmate',
    title: 'AskMate — Knowledge-Grounded AI',
    subtitle: 'RAG Chatbot with Semantic Threshold Routing',
    category: 'AI / ML',
    description:
      'Retrieval-augmented chatbot for knowledge-base Q&A with embedding-based semantic retrieval, a 0.75 cosine-similarity routing threshold, and an LLM fallback for unmatched queries.',
    problem:
      'Standard LLM wrappers hallucinate on domain-specific knowledge bases when retrieval confidence is uncalibrated.',
    solution:
      'Built a FastAPI + Python RAG pipeline pairing semantic vector retrieval with a 0.75 cosine-similarity gate that routes high-confidence matches directly and falls back to OpenAI LLM synthesis when needed.',
    impact: [
      'Embedding-based semantic retrieval with 0.75 cosine-similarity routing threshold',
      'Clean LLM fallback handling for out-of-distribution user queries',
      'Deployed live on Vercel for instant browser testing',
    ],
    metrics: [
      { label: 'Routing Gate', value: '0.75 Cosine' },
      { label: 'Backend', value: 'FastAPI' },
      { label: 'Deployment', value: 'Live on Vercel' },
    ],
    techStack: ['Python', 'FastAPI', 'OpenAI API', 'RAG', 'Vercel'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: 'https://askmate-green.vercel.app',
    image: '/images/askmate_hero.png',
    galleryImages: ['/images/askmate_hero.png'],
    featured: true,
    gridSpan: 'md:col-span-2 lg:col-span-2 lg:row-span-1',
    gradient: 'from-emerald-950/80 via-emerald-900/35 to-black',
    architecture: [
      { id: 'embed', label: 'Query Embedding', tech: 'OpenAI / Vector', detail: 'Encodes incoming questions into dense semantic embeddings.' },
      { id: 'gate', label: 'Similarity Gate', tech: '0.75 Cosine', detail: 'Routes matches >= 0.75 cosine similarity to grounded knowledge chunks.' },
      { id: 'llm', label: 'LLM Fallback', tech: 'FastAPI + OpenAI', detail: 'Synthesizes structured fallback responses for unmatched queries.' },
      { id: 'ui', label: 'Web Interface', tech: 'Vercel', detail: 'Delivers fast, clean conversational Q&A in the browser.' },
    ],
  },
  {
    id: 2,
    slug: 'trackvision',
    title: 'TrackVision — Object Tracking',
    subtitle: 'Real-Time YOLOv8 + DeepSORT Video Analytics',
    category: 'Computer Vision',
    description:
      'Video analysis pipeline for webcam and file inputs with persistent object IDs, bounding boxes, track trails, velocity overlays, and FastAPI endpoints for live streams and session stats.',
    problem:
      'Raw frame-by-frame object detectors lose object identity across frames and lack motion telemetry for analytics.',
    solution:
      'Combined YOLOv8 detection with DeepSORT multi-object tracking in OpenCV, rendering persistent IDs, trajectory trails, and velocity overlays behind FastAPI streaming endpoints.',
    impact: [
      'Supports both live webcam feeds and uploaded video files',
      'Persistent track IDs, motion trails, and velocity vector overlays',
      'REST & streaming FastAPI endpoints for detection data and session stats',
    ],
    metrics: [
      { label: 'Detector', value: 'YOLOv8' },
      { label: 'Tracker', value: 'DeepSORT' },
      { label: 'API Layer', value: 'FastAPI' },
    ],
    techStack: ['YOLOv8', 'DeepSORT', 'OpenCV', 'FastAPI', 'Python'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    image: '/images/detail_dashboard_1.png',
    featured: true,
    gridSpan: 'md:col-span-1 lg:col-span-1 lg:row-span-1',
    gradient: 'from-emerald-950/75 via-neutral-950/80 to-black',
    architecture: [
      { id: 'ingest', label: 'Frame Ingest', tech: 'OpenCV', detail: 'Captures real-time frames from webcam streams or video files.' },
      { id: 'detect', label: 'Object Detector', tech: 'YOLOv8', detail: 'Extracts bounding boxes, class labels, and confidence scores.' },
      { id: 'track', label: 'Multi-Tracker', tech: 'DeepSORT', detail: 'Assigns persistent IDs, motion trails, and velocity vectors.' },
      { id: 'api', label: 'Stream & Stats', tech: 'FastAPI', detail: 'Serves annotated video streams, detection JSON, and session metrics.' },
    ],
  },
  {
    id: 3,
    slug: 'deepguard',
    title: 'DeepGuard — Deepfake Detection',
    subtitle: 'Client-Side ONNX & WebAssembly Inference',
    category: 'Computer Vision',
    description:
      'Browser-extension prototype for client-side video deepfake inference featuring PyTorch-to-ONNX model export and an INT8 quantization workflow for fast integration testing.',
    problem:
      'Sending video frames to cloud servers for deepfake screening introduces latency, bandwidth cost, and privacy risks.',
    solution:
      'Exported PyTorch detection models to ONNX with INT8 quantization and ran inference directly inside the browser via ONNX Runtime Web and WebAssembly.',
    impact: [
      'Zero-server-upload client-side video inference in a browser extension',
      'End-to-end PyTorch -> ONNX export and INT8 quantization pipeline',
      'Lightweight WebAssembly runtime suited for local integration testing',
    ],
    metrics: [
      { label: 'Runtime', value: 'ONNX Web + WASM' },
      { label: 'Precision', value: 'INT8 Quantized' },
      { label: 'Training', value: 'PyTorch' },
    ],
    techStack: ['ONNX Runtime Web', 'PyTorch', 'WebAssembly', 'Computer Vision'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    image: '/images/icon_neural.png',
    gridSpan: 'md:col-span-1 lg:col-span-1 lg:row-span-1',
    gradient: 'from-emerald-950/70 via-neutral-950/70 to-black',
    architecture: [
      { id: 'train', label: 'Model Export', tech: 'PyTorch -> ONNX', detail: 'Converts detection weights into portable ONNX computation graphs.' },
      { id: 'quant', label: 'Quantizer', tech: 'INT8 Calibration', detail: 'Compresses model size and accelerates browser execution.' },
      { id: 'wasm', label: 'Client Inference', tech: 'ONNX Runtime Web', detail: 'Runs frame classification locally using WebAssembly.' },
      { id: 'ext', label: 'Browser Guard', tech: 'Extension UI', detail: 'Flags suspicious video segments directly in the browser.' },
    ],
  },
  {
    id: 4,
    slug: 'geoslide',
    title: 'GeoSlide — Landslide Prediction',
    subtitle: 'ML Environmental Risk Inference in Django',
    category: 'AI / ML',
    description:
      'Integrated TensorFlow machine learning inference into a Django web application to estimate landslide-prone conditions from environmental inputs, deployed live on Vercel.',
    problem:
      'Terrain monitoring requires early hazard scoring from rainfall, soil moisture, and slope conditions before critical thresholds hit.',
    solution:
      'Integrated a trained TensorFlow inference model directly into a Django web application to deliver real-time landslide risk predictions.',
    impact: [
      'Real-time risk classification from multi-feature environmental inputs',
      'TensorFlow model inference integrated cleanly into Django views',
      'Publicly deployed on Vercel for instant stakeholder inspection',
    ],
    metrics: [
      { label: 'Deployment', value: 'Live on Vercel' },
      { label: 'ML Engine', value: 'TensorFlow' },
      { label: 'Backend', value: 'Django' },
    ],
    techStack: ['Python', 'Django', 'TensorFlow', 'Vercel'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: 'https://geoslide-ai.vercel.app',
    image: '/images/geoslide_hero.png',
    galleryImages: ['/images/geoslide_hero.png', '/images/detail_code_2.png'],
    gridSpan: 'md:col-span-1 lg:col-span-1 lg:row-span-1',
    gradient: 'from-emerald-950/80 via-green-950/40 to-black',
    architecture: [
      { id: 'sensors', label: 'Env Inputs', tech: 'Telemetry', detail: 'Captures rainfall, soil saturation, and slope parameters.' },
      { id: 'prep', label: 'Feature Scaler', tech: 'NumPy / Python', detail: 'Normalizes environmental readings for model inference.' },
      { id: 'model', label: 'Risk Classifier', tech: 'TensorFlow', detail: 'Computes landslide-prone condition probability.' },
      { id: 'dash', label: 'Web Dashboard', tech: 'Django + Vercel', detail: 'Presents real-time risk alerts and prediction outputs.' },
    ],
  },
  {
    id: 5,
    slug: 'taskflow',
    title: 'TaskFlow — Real-Time Task Manager',
    subtitle: 'Full-Stack Kanban with JWT & Socket.IO Sync',
    category: 'Full-Stack',
    description:
      'Full-stack Kanban application with task CRUD, JWT authentication, multi-criteria filtering, and Socket.IO-based live board synchronization across connected clients.',
    problem:
      'Collaborative project boards feel sluggish when teammates must refresh to see status changes or task assignments.',
    solution:
      'Built a TypeScript + React frontend paired with an Express + MongoDB API, JWT auth middleware, and Socket.IO rooms for instant cross-client board updates.',
    impact: [
      'Complete task CRUD with status columns and dynamic filtering',
      'Stateless JWT authentication protecting workspace routes',
      'Live bidirectional Socket.IO event sync across active clients',
    ],
    metrics: [
      { label: 'Sync', value: 'Socket.IO' },
      { label: 'Auth', value: 'JWT' },
      { label: 'Database', value: 'MongoDB' },
    ],
    techStack: ['React', 'TypeScript', 'Express', 'MongoDB', 'Socket.IO'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    image: '/images/detail_code_2.png',
    featured: true,
    gridSpan: 'md:col-span-1 lg:col-span-1 lg:row-span-1',
    gradient: 'from-emerald-950/70 via-neutral-950/50 to-black',
    interactiveDemo: 'nexus',
    architecture: [
      { id: 'client', label: 'Kanban UI', tech: 'React + TS', detail: 'Manages board columns, filtering, and optimistic drag updates.' },
      { id: 'auth', label: 'Auth & CRUD', tech: 'Express + JWT', detail: 'Validates JWT tokens and exposes RESTful task endpoints.' },
      { id: 'sync', label: 'Live Sync', tech: 'Socket.IO', detail: 'Broadcasts task moves and edits instantaneously to connected peers.' },
      { id: 'db', label: 'Document Store', tech: 'MongoDB', detail: 'Persists users, boards, task states, and timestamps.' },
    ],
  },
  {
    id: 6,
    slug: 'askbot',
    title: 'AskBot — NLP FAQ Retrieval',
    subtitle: 'TF-IDF, Cosine Similarity & RapidFuzz Routing',
    category: 'AI / ML',
    description:
      'Implemented TF-IDF and cosine-similarity ranking across 60 FAQs, paired with RapidFuzz fuzzy matching for typos and confidence-based response routing in Flask.',
    problem:
      'Keyword-only FAQ search fails on typos and phrasing variations, while pure LLM bots add unnecessary API cost for known questions.',
    solution:
      'Combined scikit-learn TF-IDF vector cosine-similarity scoring with RapidFuzz typo tolerance and confidence thresholds inside a fast Flask service.',
    impact: [
      'Ranked retrieval across 60 structured FAQ entries in milliseconds',
      'RapidFuzz typo resilience for noisy user input',
      'Confidence-based routing separating direct hits from fallbacks',
    ],
    metrics: [
      { label: 'Corpus', value: '60 FAQs' },
      { label: 'Ranking', value: 'TF-IDF + Cosine' },
      { label: 'Backend', value: 'Flask' },
    ],
    techStack: ['Flask', 'scikit-learn', 'RapidFuzz', 'Python', 'NLP'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    image: '/images/detail_dashboard_1.png',
    gridSpan: 'md:col-span-2 lg:col-span-2 lg:row-span-1',
    gradient: 'from-emerald-950/75 via-neutral-950/80 to-black',
    architecture: [
      { id: 'norm', label: 'Fuzzy Pre-Match', tech: 'RapidFuzz', detail: 'Handles spelling mistakes and near-match phrasing.' },
      { id: 'vec', label: 'TF-IDF Index', tech: 'scikit-learn', detail: 'Vectorizes 60 FAQ questions into weighted term space.' },
      { id: 'rank', label: 'Cosine Ranker', tech: 'Confidence Gate', detail: 'Scores similarity and routes based on confidence tier.' },
      { id: 'api', label: 'FAQ Endpoint', tech: 'Flask', detail: 'Returns the highest-scoring verified answer payload.' },
    ],
  },
]

export const ACCORDION_PROJECTS: ProjectItem[] = [
  {
    id: 7,
    slug: 'museai',
    title: 'MuseAI — AI Music Generation Platform',
    subtitle: 'Generative Audio Synthesis & Style Transfer',
    category: 'AI / ML',
    description:
      'End-to-end AI music generation platform with ML models for audio synthesis and music style transfer; built Django REST backend with a custom React audio player.',
    problem:
      'Independent creators struggle to rapidly prototype backing tracks and experiment with cross-genre style transfer without heavy DAW tooling.',
    solution:
      'Built an inference pipeline pairing spectrogram-based neural audio synthesis with a Django REST API and a custom Web Audio React playback interface.',
    impact: [
      'Unified multi-stage ML inference behind clean async REST endpoints',
      'Custom React waveform player with real-time stem & tempo controls',
    ],
    metrics: [
      { label: 'Pipeline', value: 'End-to-End ML' },
      { label: 'Backend', value: 'Django REST' },
    ],
    techStack: ['Python', 'Django', 'AI/ML', 'Audio Processing', 'React'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    image: '/images/museai_hero.png',
    interactiveDemo: 'museai',
    architecture: [
      { id: 'input', label: 'Prompt / Seed', tech: 'React UI', detail: 'Captures genre, BPM, mood tokens, or seed audio clip.' },
      { id: 'api', label: 'Inference API', tech: 'Django REST', detail: 'Validates payload and queues synthesis job.' },
      { id: 'ml', label: 'Synth & Transfer', tech: 'Python ML', detail: 'Generates spectrograms and performs style transfer.' },
      { id: 'player', label: 'Waveform Player', tech: 'Web Audio', detail: 'Renders interactive frequency spectrum and playback.' },
    ],
  },
  {
    id: 8,
    slug: 'nexus',
    title: 'Nexus — Real-Time WebSocket Channels',
    subtitle: 'Bidirectional Messaging & Presence Discovery',
    category: 'Full-Stack',
    description:
      'Live communication platform utilizing Node.js WebSockets with active channel persistence and real-time user presence detection.',
    problem: 'HTTP polling creates sluggish chat experiences and stale online-presence indicators.',
    solution: 'Built an event-driven Node.js WebSocket server managing persistent rooms, heartbeats, and instant broadcasts.',
    impact: ['Persistent room state with live online-user presence discovery', 'Low-latency bidirectional frame dispatch'],
    metrics: [
      { label: 'Transport', value: 'WebSockets' },
      { label: 'Runtime', value: 'Node.js' },
    ],
    techStack: ['Node.js', 'WebSockets', 'Full-Stack', 'Real-Time'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    image: '/images/detail_code_2.png',
    interactiveDemo: 'nexus',
    architecture: [
      { id: 'client', label: 'WS Client', tech: 'Browser Socket', detail: 'Maintains full-duplex socket handshake.' },
      { id: 'hub', label: 'Socket Gateway', tech: 'Node.js', detail: 'Routes room events and presence pings.' },
      { id: 'fanout', label: 'Room Fan-out', tech: 'Broadcast', detail: 'Dispatches ordered JSON frames to subscribed peers.' },
    ],
  },
  {
    id: 9,
    slug: 'harmony-iot',
    title: 'Harmony in Devotion — Arduino IoT',
    subtitle: 'Embedded Sensor Array & Synchronized A/V Node',
    category: 'IoT / Hardware',
    description:
      'Arduino-powered hardware installation reading ambient sensors and triggering synchronized LEDs and audio.',
    problem: 'Physical installations need deterministic, low-latency sensor polling without flicker or audio drift.',
    solution: 'Wrote non-blocking Embedded C firmware polling analog/digital sensors and driving PWM LED arrays & audio triggers.',
    impact: ['Deterministic real-time hardware loop in Embedded C', 'Synchronized ambient light + audio response'],
    metrics: [
      { label: 'MCU', value: 'Arduino' },
      { label: 'Firmware', value: 'Embedded C' },
    ],
    techStack: ['Arduino', 'IoT', 'Embedded C', 'Circuit Design'],
    githubUrl: 'https://github.com/lord-scv',
    liveUrl: null,
    image: '/images/icon_circuit.png',
    architecture: [
      { id: 'adc', label: 'Sensor Array', tech: 'Analog/Digital', detail: 'Samples ambient proximity and light levels.' },
      { id: 'mcu', label: 'Firmware Loop', tech: 'Embedded C', detail: 'Debounces signals and computes PWM curves.' },
      { id: 'act', label: 'LED + Audio', tech: 'Hardware Out', detail: 'Triggers synchronized lighting patterns & sound.' },
    ],
  },
]

export const ALL_PROJECTS: ProjectItem[] = [...BENTO_PROJECTS, ...ACCORDION_PROJECTS]
