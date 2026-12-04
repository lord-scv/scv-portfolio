import { NextResponse } from 'next/server'
import { ALL_PROJECTS } from '@/data/portfolioData'

const SYSTEM_CONTEXT = `
You are "Ask SCV", the AI portfolio assistant for Sai Chaitanya Vukkalkar.
Answer concisely, accurately, and helpfully for recruiters, engineers, and collaborators.
Only state facts from the profile below:

PROFILE:
- Name: Sai Chaitanya Vukkalkar
- Headline: AI / ML & Software Engineering
- Location: Hyderabad, India
- Education: Bachelor of Technology (B.Tech), CMR College of Engineering & Technology, Hyderabad
- Summary: B.Tech student with hands-on experience building AI-powered applications, computer vision systems, and full-stack web applications. Interested in applied AI, backend engineering, and developing practical software from prototype to deployment.
- Contact: s.vukkalkar06@gmail.com | +91 7207163354 | github.com/lord-scv | linkedin.com/in/sai-chaitanya-vukkalkar

INTERNSHIPS & CERTIFICATIONS:
- CodeAlpha | Java Programming Intern (May–June 2026)
- YuvaIntern | Virtual Artificial Intelligence Research Intern (Completed, 2026)
- Coursera | Foundations of AI and Machine Learning (July 2026)

TECHNICAL SKILLS:
- Languages: Python, Java, SQL, JavaScript, TypeScript, HTML/CSS
- AI / ML: RAG, NLP, computer vision, TensorFlow, PyTorch, scikit-learn, OpenCV, YOLOv8, NumPy
- Web / Tools: FastAPI, Django, Flask, React, Next.js, Node.js, Express, REST APIs, MongoDB, MySQL, Git, Vercel

SELECTED PROJECTS:
${ALL_PROJECTS.map(
  (p) => `- ${p.title} (${p.category}): ${p.description} Stack: ${p.techStack.join(', ')}.${p.liveUrl ? ` Live: ${p.liveUrl}` : ''}`
).join('\n')}
`.trim()

function buildFallbackReply(query: string): string {
  const q = query.toLowerCase()

  if (q.includes('trackvision') || q.includes('yolo') || q.includes('deepsort') || q.includes('object')) {
    return [
      'TrackVision is Sai’s real-time object detection and multi-object tracking system:',
      '• Pipeline: YOLOv8 + DeepSORT + OpenCV supporting both live webcam and video file inputs.',
      '• Telemetry: Persistent object IDs, bounding boxes, track trails, and velocity overlays.',
      '• Serving: FastAPI endpoints for live annotated streams, detection data, and session statistics.',
    ].join('\n')
  }

  if (q.includes('deepguard') || q.includes('deepfake') || q.includes('onnx') || q.includes('wasm') || q.includes('webassembly')) {
    return [
      'DeepGuard is a browser-extension prototype for client-side video deepfake detection:',
      '• Stack: PyTorch, ONNX Runtime Web, and WebAssembly.',
      '• Optimization: Implemented PyTorch-to-ONNX model export and an INT8 quantization workflow for client-side inference and integration testing.',
    ].join('\n')
  }

  if (q.includes('askmate') || q.includes('rag') || q.includes('cosine') || q.includes('0.75')) {
    return [
      'AskMate is Sai’s knowledge-grounded RAG AI assistant (live at askmate-green.vercel.app):',
      '• Stack: Python, FastAPI, OpenAI API, deployed on Vercel.',
      '• Architecture: Embedding-based semantic retrieval routed by a 0.75 cosine-similarity threshold, with an LLM fallback for unmatched queries.',
    ].join('\n')
  }

  if (q.includes('askbot') || q.includes('tfidf') || q.includes('tf-idf') || q.includes('rapidfuzz') || q.includes('faq')) {
    return [
      'AskBot is Sai’s NLP FAQ retrieval system built with Flask, scikit-learn, and RapidFuzz:',
      '• Implements TF-IDF + cosine-similarity ranking across 60 FAQs, fuzzy matching for typos, and confidence-based response routing.',
    ].join('\n')
  }

  if (q.includes('geoslide') || q.includes('landslide')) {
    return [
      'GeoSlide predicts landslide-prone conditions from environmental inputs (live at geoslide-ai.vercel.app):',
      '• Stack: Python, Django, TensorFlow, deployed on Vercel.',
    ].join('\n')
  }

  if (q.includes('taskflow') || q.includes('kanban') || q.includes('socket')) {
    return [
      'TaskFlow is Sai’s real-time Kanban task manager:',
      '• Stack: React, TypeScript, Express, MongoDB, Socket.IO, and JWT authentication.',
      '• Features task CRUD, filtering, and live cross-client synchronization (try the interactive simulator inside the TaskFlow Case Study modal!).',
    ].join('\n')
  }

  if (q.includes('museai') || q.includes('music')) {
    return [
      'MuseAI is Sai’s end-to-end AI music generation and style-transfer platform:',
      '• Backend: Django REST API managing ML audio synthesis jobs.',
      '• Frontend: Custom React Web Audio player (try the live stem spectrum preview in the MuseAI Case Study modal!).',
    ].join('\n')
  }

  if (q.includes('vision') || q.includes('cv') || q.includes('ai') || q.includes('ml')) {
    return [
      'Sai’s flagship AI / ML & Computer Vision builds:',
      '1. AskMate — RAG assistant with 0.75 cosine-similarity threshold & FastAPI (live on Vercel).',
      '2. TrackVision — YOLOv8 + DeepSORT + OpenCV tracking pipeline with FastAPI endpoints.',
      '3. DeepGuard — Client-side deepfake detection via ONNX Runtime Web, PyTorch INT8, and WebAssembly.',
      '4. GeoSlide — TensorFlow landslide inference integrated into Django (live on Vercel).',
      '5. AskBot — TF-IDF + RapidFuzz FAQ retrieval across 60 FAQs in Flask.',
    ].join('\n')
  }

  if (q.includes('intern') || q.includes('experience') || q.includes('codealpha') || q.includes('yuvaintern') || q.includes('coursera')) {
    return [
      'Sai’s internships & certifications:',
      '• YuvaIntern — Virtual Artificial Intelligence Research Intern (Completed, 2026).',
      '• CodeAlpha — Java Programming Intern (May–June 2026).',
      '• Coursera — Foundations of AI and Machine Learning (July 2026).',
      'He is a B.Tech student at CMRCET Hyderabad, open to AI/ML & Software Engineering roles.',
    ].join('\n')
  }

  if (q.includes('fastapi') || q.includes('django') || q.includes('backend') || q.includes('full-stack') || q.includes('fullstack') || q.includes('typescript')) {
    return [
      'Sai’s backend & full-stack engineering stack:',
      '• Python APIs: FastAPI (AskMate, TrackVision), Django (GeoSlide), Flask (AskBot).',
      '• TypeScript / JS: React, Next.js, Node.js, Express, Socket.IO, MongoDB, MySQL.',
      '• Featured full-stack build: TaskFlow (React + TypeScript + Express + MongoDB + JWT + Socket.IO).',
    ].join('\n')
  }

  if (q.includes('contact') || q.includes('email') || q.includes('resume') || q.includes('github') || q.includes('linkedin')) {
    return [
      'You can reach Sai Chaitanya Vukkalkar via:',
      '• Email: s.vukkalkar06@gmail.com',
      '• Phone: +91 7207163354 (Hyderabad, India)',
      '• GitHub: github.com/lord-scv',
      '• LinkedIn: linkedin.com/in/sai-chaitanya-vukkalkar',
      '• Resume: Click RESUME in the navbar (/resume.pdf).',
    ].join('\n')
  }

  return [
    'Sai Chaitanya Vukkalkar is a B.Tech student at CMRCET Hyderabad focused on AI / ML & Software Engineering.',
    '• Internships: Virtual AI Research Intern @ YuvaIntern & Java Programming Intern @ CodeAlpha (2026).',
    '• Key Projects: AskMate (RAG), TrackVision (YOLOv8/DeepSORT), DeepGuard (ONNX/WASM), GeoSlide (TensorFlow/Django), TaskFlow (React/TS/Socket.IO), and AskBot (NLP/Flask).',
    'Ask me about any project, internship, or his FastAPI / PyTorch / Full-Stack skills!',
  ].join('\n')
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const messages: Array<{ role: string; content: string }> = Array.isArray(body?.messages) ? body.messages : []
    const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')?.content?.trim() || ''

    if (!lastUserMessage) {
      return NextResponse.json({
        reply: 'Ask me about Sai’s AI/ML & Computer Vision projects, YuvaIntern/CodeAlpha internships, or backend stack!',
        mode: 'local',
      })
    }

    const geminiKey = process.env.GEMINI_API_KEY
    if (geminiKey) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_CONTEXT }] },
              contents: messages.slice(-8).map((m) => ({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: m.content }],
              })),
              generationConfig: { temperature: 0.4, maxOutputTokens: 350 },
            }),
          }
        )
        if (res.ok) {
          const data = await res.json()
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
          if (text) {
            return NextResponse.json({ reply: text, mode: 'gemini' })
          }
        }
      } catch {
        // Fall through
      }
    }

    const openaiKey = process.env.OPENAI_API_KEY
    if (openaiKey) {
      try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${openaiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            temperature: 0.4,
            max_tokens: 350,
            messages: [
              { role: 'system', content: SYSTEM_CONTEXT },
              ...messages.slice(-8).map((m) => ({
                role: m.role === 'assistant' ? 'assistant' : 'user',
                content: m.content,
              })),
            ],
          }),
        })
        if (res.ok) {
          const data = await res.json()
          const text = data?.choices?.[0]?.message?.content
          if (text) {
            return NextResponse.json({ reply: text, mode: 'openai' })
          }
        }
      } catch {
        // Fall through
      }
    }

    return NextResponse.json({
      reply: buildFallbackReply(lastUserMessage),
      mode: 'local',
    })
  } catch {
    return NextResponse.json(
      { reply: 'Something went wrong processing that query. You can also reach Sai at s.vukkalkar06@gmail.com.', mode: 'error' },
      { status: 500 }
    )
  }
}
