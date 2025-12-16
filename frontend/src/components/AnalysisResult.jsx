function AnalysisResult({ result }) {
    if (!result) return null

    const { verdict, confidence, explanation, red_flags, credibility_indicators } = result

    const getVerdictClass = () => {
        switch (verdict) {
            case 'FAKE': return 'verdict-fake'
            case 'REAL': return 'verdict-real'
            default: return 'verdict-uncertain'
        }
    }

    const getVerdictEmoji = () => {
        switch (verdict) {
            case 'FAKE': return '❌'
            case 'REAL': return '✅'
            default: return '❓'
        }
    }

    const getConfidenceColor = () => {
        if (confidence >= 70) return verdict === 'REAL' ? '#10b981' : '#ef4444'
        if (confidence >= 40) return '#f59e0b'
        return '#6b7280'
    }

    return (
        <div className={`analysis-result ${getVerdictClass()}`}>
            <div className="result-header">
                <div className="verdict-badge">
                    <span className="verdict-emoji">{getVerdictEmoji()}</span>
                    <span className="verdict-text">{verdict}</span>
                </div>

                <div className="confidence-meter">
                    <span className="confidence-label">Confidence</span>
                    <div className="confidence-bar-container">
                        <div
                            className="confidence-bar"
                            style={{
                                width: `${confidence}%`,
                                backgroundColor: getConfidenceColor()
                            }}
                        />
                    </div>
                    <span className="confidence-value">{confidence}%</span>
                </div>
            </div>

            <div className="explanation-section">
                <h3>📋 Analysis</h3>
                <p>{explanation}</p>
            </div>

            {red_flags && red_flags.length > 0 && (
                <div className="flags-section red-flags">
                    <h3>🚩 Red Flags Detected</h3>
                    <ul>
                        {red_flags.map((flag, index) => (
                            <li key={index}>{flag}</li>
                        ))}
                    </ul>
                </div>
            )}

            {credibility_indicators && credibility_indicators.length > 0 && (
                <div className="flags-section green-flags">
                    <h3>✓ Credibility Indicators</h3>
                    <ul>
                        {credibility_indicators.map((indicator, index) => (
                            <li key={index}>{indicator}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default AnalysisResult
