# 🎙️ AI Podcast Clipper

An AI-powered platform that automatically transforms long-form podcasts into viral-ready short clips. Upload your podcast, and let AI extract the most engaging moments with smart face tracking, vertical video formatting, and auto-generated subtitles.

## 🚀 Features

- **AI-Powered Clip Detection** - Automatically identifies viral moments, complete stories, and engaging segments
- **Smart Face Tracking** - Intelligent face detection and cropping for vertical video
- **Auto Subtitles** - Word-level subtitle generation with custom styling
- **Multiple Clip Modes** - Short & Punchy (15-45s), Deep Cuts (45-90s), or Smart Mix
- **Cloud Processing** - Scalable GPU-accelerated processing with Modal
- **Credit System** - Usage-based pricing with Paystack integration
- **Modern Dashboard** - Upload, manage clips, and track analytics

## 📦 Project Structure

```
ai-podcast-clipper/
├── backend/          # Python backend (Modal, WhisperX, AI processing)
├── frontend/         # Next.js web application
└── README.md         # This file
```

## 🛠️ Tech Stack

### Backend
- **Modal** - Serverless GPU compute platform
- **WhisperX** - Speech transcription with word-level timestamps
- **Google Gemini** - AI-powered clip selection
- **FFmpeg** - Video processing and editing
- **Cloudflare R2** - S3-compatible object storage
- **FastAPI** - API endpoints

### Frontend
- **Next.js 15** - React framework with App Router
- **Prisma** - Database ORM with PostgreSQL
- **NextAuth.js** - Authentication (Email/OAuth)
- **Inngest** - Background job processing
- **Radix UI + Tailwind CSS** - Modern UI components
- **AWS S3** - File storage

## 🚀 Quick Start

### Prerequisites
- Python 3.12+
- Node.js 20+
- PostgreSQL database
- Modal account (for backend)
- AWS S3 or Cloudflare R2 bucket

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Configure Modal secrets (R2, Gemini API key)
modal secret create ai-podcast-clipper-secret
modal deploy main.py
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Configure environment variables in .env
npm run db:generate
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to access the application.

## 📖 Documentation

- **Frontend README**: See [`frontend/README.md`](./frontend/README.md) for detailed setup and API documentation
- **Backend**: Check [`backend/main.py`](./backend/main.py) for clip modes and processing pipeline

## 🎬 How It Works

1. **Upload** - User uploads podcast video via the web dashboard
2. **Transcription** - WhisperX generates word-level transcript with timestamps
3. **AI Analysis** - Gemini AI identifies the best moments based on selected mode
4. **Processing** - Each clip is extracted, face-tracked, reformatted to vertical (9:16), and subtitled
5. **Delivery** - Processed clips are uploaded to cloud storage and available in dashboard

## 📄 License

MIT License

---

Built with ❤️ using Modal, Next.js, and the T3 Stack
