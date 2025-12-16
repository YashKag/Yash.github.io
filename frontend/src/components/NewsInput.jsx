import { useState } from 'react'

function NewsInput({ onAnalyze, isLoading }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim().length >= 50) {
      onAnalyze(text)
    }
  }

  const charCount = text.length
  const isValid = charCount >= 50 && charCount <= 10000

  return (
    <div className="news-input-container">
      <form onSubmit={handleSubmit}>
        <div className="input-header">
          <h2>📰 Paste News Article</h2>
          <span className={`char-count ${isValid ? 'valid' : charCount > 0 ? 'invalid' : ''}`}>
            {charCount.toLocaleString()} / 10,000 characters
          </span>
        </div>
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the news article text here... (minimum 50 characters)"
          rows={12}
          disabled={isLoading}
          className="news-textarea"
        />

        {charCount > 0 && charCount < 50 && (
          <p className="hint-text">⚠️ Please enter at least 50 characters for accurate analysis</p>
        )}

        <button 
          type="submit" 
          disabled={!isValid || isLoading}
          className={`analyze-btn ${isLoading ? 'loading' : ''}`}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Analyzing with AI...
            </>
          ) : (
            <>🔍 Analyze for Fake News</>
          )}
        </button>
      </form>
    </div>
  )
}

export default NewsInput
