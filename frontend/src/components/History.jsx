function History({ history, onSelect, onClear }) {
    if (!history || history.length === 0) return null

    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const truncateText = (text, maxLength = 60) => {
        if (text.length <= maxLength) return text
        return text.substring(0, maxLength) + '...'
    }

    const getVerdictBadge = (verdict) => {
        switch (verdict) {
            case 'FAKE': return '❌'
            case 'REAL': return '✅'
            default: return '❓'
        }
    }

    return (
        <div className="history-container">
            <div className="history-header">
                <h3>📚 Recent Analyses</h3>
                <button onClick={onClear} className="clear-btn">Clear All</button>
            </div>

            <div className="history-list">
                {history.map((item, index) => (
                    <div
                        key={index}
                        className="history-item"
                        onClick={() => onSelect(item)}
                    >
                        <span className="history-verdict">{getVerdictBadge(item.result.verdict)}</span>
                        <div className="history-content">
                            <p className="history-text">{truncateText(item.text)}</p>
                            <span className="history-date">{formatDate(item.timestamp)}</span>
                        </div>
                        <span className="history-confidence">{item.result.confidence}%</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default History
