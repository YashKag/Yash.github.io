# 🔍 Fake News Detector

AI-powered fake news detection using **local Ollama models**. Your data stays on your machine!

![Python](https://img.shields.io/badge/Python-3.8+-blue)
![React](https://img.shields.io/badge/React-18+-61DAFB)
![Ollama](https://img.shields.io/badge/Ollama-Local_AI-black)

## ✨ Features

- 🤖 **Local AI Analysis** - Uses your local Ollama models for privacy
- 📊 **Confidence Scores** - See how certain the AI is about its verdict
- 🚩 **Red Flag Detection** - Identifies specific misinformation indicators
- 📚 **Analysis History** - Track your previous analyses
- 🎨 **Premium UI** - Beautiful dark theme with glassmorphism effects

## 🚀 Quick Start

### Prerequisites

1. **Install Ollama**: Download from [ollama.ai](https://ollama.ai)
2. **Pull a model**:
   ```bash
   ollama pull llama2
   ```
3. **Python 3.8+** and **Node.js 18+**

### Run the Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

The API will start at `http://localhost:5000`

### Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## 📁 Project Structure

```
├── backend/
│   ├── app.py              # Flask API server
│   ├── ollama_client.py    # Ollama integration
│   └── requirements.txt    # Python dependencies
└── frontend/
    ├── src/
    │   ├── App.jsx         # Main React component
    │   ├── App.css         # Premium styling
    │   └── components/     # UI components
    └── package.json
```

## 🔌 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Check server & Ollama status |
| `/api/models` | GET | List available Ollama models |
| `/api/analyze` | POST | Analyze text for fake news |

## 🎯 How It Works

1. Paste a news article into the text area
2. Click "Analyze for Fake News"
3. The AI examines the text for:
   - Sensationalist language
   - Lack of credible sources
   - Logical inconsistencies
   - Vague or unverifiable claims
4. Get a verdict (REAL/FAKE/UNCERTAIN) with confidence score

## 📝 License

MIT License - Feel free to modify and use!
