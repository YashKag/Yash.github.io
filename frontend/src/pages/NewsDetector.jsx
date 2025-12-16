import { useState, useEffect } from 'react'
import NewsInput from '../components/NewsInput'
import AnalysisResult from '../components/AnalysisResult'
import UserVote from '../components/UserVote'
import History from '../components/History'

const API_URL = 'http://localhost:5000/api'

function NewsDetector() {
    const [isLoading, setIsLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [error, setError] = useState(null)
    const [history, setHistory] = useState([])
    const [serverStatus, setServerStatus] = useState({ server: 'checking', ollama: 'checking' })
    const [selectedModel, setSelectedModel] = useState('llama2')
    const [currentText, setCurrentText] = useState('')
    const [userVote, setUserVote] = useState(null)
    const [showVoting, setShowVoting] = useState(false)

    useEffect(() => {
        const savedHistory = localStorage.getItem('fakeNewsHistory')
        if (savedHistory) {
            setHistory(JSON.parse(savedHistory))
        }
        checkServerHealth()
    }, [])

    const checkServerHealth = async () => {
        try {
            const response = await fetch(`${API_URL}/health`)
            const data = await response.json()
            setServerStatus({ server: data.server, ollama: data.ollama })
            if (data.available_models && data.available_models.length > 0) {
                setSelectedModel(data.available_models[0])
            }
        } catch {
            setServerStatus({ server: 'offline', ollama: 'unknown' })
        }
    }

    const saveHistory = (newHistory) => {
        setHistory(newHistory)
        localStorage.setItem('fakeNewsHistory', JSON.stringify(newHistory))
    }

    const handleTextSubmit = (text) => {
        setCurrentText(text)
        setResult(null)
        setUserVote(null)
        setError(null)
        setShowVoting(true)
    }

    const handleVoteSubmit = async (vote) => {
        setUserVote(vote)
        setIsLoading(true)
        setError(null)

        try {
            const response = await fetch(`${API_URL}/analyze`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: currentText, model: selectedModel })
            })

            const data = await response.json()

            if (data.success) {
                setResult(data)
                const newHistory = [
                    { text: currentText, result: data, userVote: vote, timestamp: Date.now() },
                    ...history.slice(0, 9)
                ]
                saveHistory(newHistory)
            } else {
                setError(data.error || 'Analysis failed')
            }
        } catch (err) {
            setError('Failed to connect to server. Make sure the Python backend is running.')
        } finally {
            setIsLoading(false)
        }
    }

    const handleSelectHistory = (item) => {
        setResult(item.result)
        setUserVote(item.userVote || null)
        setCurrentText(item.text)
        setShowVoting(true)
    }

    const handleClearHistory = () => {
        saveHistory([])
    }

    const handleNewAnalysis = () => {
        setResult(null)
        setUserVote(null)
        setCurrentText('')
        setShowVoting(false)
        setError(null)
    }

    return (
        <div className="detector-page">
            <div className="detector-header">
                <h1>🔍 News Detector</h1>
                <p>Analyze any article for signs of misinformation</p>
                <div className="status-bar">
                    <span className={`status-indicator ${serverStatus.server === 'online' ? 'online' : 'offline'}`}>
                        Server: {serverStatus.server}
                    </span>
                    <span className={`status-indicator ${serverStatus.ollama === 'connected' ? 'online' : 'offline'}`}>
                        AI: {serverStatus.ollama}
                    </span>
                </div>
            </div>

            <div className="detector-main">
                <div className="main-content">
                    {!showVoting ? (
                        <NewsInput onAnalyze={handleTextSubmit} isLoading={isLoading} />
                    ) : (
                        <>
                            <div className="text-preview">
                                <div className="preview-header">
                                    <h3>📝 News Article</h3>
                                    <button className="new-analysis-btn" onClick={handleNewAnalysis}>
                                        ← Analyze New Article
                                    </button>
                                </div>
                                <p className="preview-text">{currentText.substring(0, 300)}{currentText.length > 300 ? '...' : ''}</p>
                            </div>

                            <UserVote
                                onVoteSubmit={handleVoteSubmit}
                                aiResult={result}
                                userVote={userVote}
                            />

                            {isLoading && (
                                <div className="loading-indicator">
                                    <span className="spinner"></span>
                                    <p>AI is analyzing the article...</p>
                                </div>
                            )}

                            {error && (
                                <div className="error-message">
                                    <span>⚠️</span> {error}
                                </div>
                            )}

                            {result && <AnalysisResult result={result} />}
                        </>
                    )}
                </div>

                <aside className="sidebar">
                    <History
                        history={history}
                        onSelect={handleSelectHistory}
                        onClear={handleClearHistory}
                    />
                </aside>
            </div>
        </div>
    )
}

export default NewsDetector
