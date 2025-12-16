import { useState } from 'react'

function UserVote({ onVoteSubmit, aiResult, userVote }) {
    const [selectedVote, setSelectedVote] = useState(null)
    const [hasVoted, setHasVoted] = useState(false)

    const handleSubmit = () => {
        if (selectedVote) {
            setHasVoted(true)
            onVoteSubmit(selectedVote)
        }
    }

    const resetVote = () => {
        setSelectedVote(null)
        setHasVoted(false)
    }

    const voteOptions = [
        { value: 'REAL', emoji: '✅', label: 'Real News', color: '#10b981' },
        { value: 'FAKE', emoji: '❌', label: 'Fake News', color: '#ef4444' },
        { value: 'UNCERTAIN', emoji: '❓', label: 'Uncertain', color: '#f59e0b' }
    ]

    const getMatchStatus = () => {
        if (!aiResult || !userVote) return null
        return aiResult.verdict === userVote
    }

    const isMatch = getMatchStatus()

    return (
        <div className="user-vote-container">
            <div className="vote-header">
                <h3>🗳️ What's Your Opinion?</h3>
                <p>Cast your vote before seeing the AI analysis</p>
            </div>

            {!hasVoted ? (
                <>
                    <div className="vote-options">
                        {voteOptions.map((option) => (
                            <button
                                key={option.value}
                                className={`vote-option ${selectedVote === option.value ? 'selected' : ''}`}
                                onClick={() => setSelectedVote(option.value)}
                                style={{
                                    '--option-color': option.color
                                }}
                            >
                                <span className="vote-emoji">{option.emoji}</span>
                                <span className="vote-label">{option.label}</span>
                            </button>
                        ))}
                    </div>

                    <button
                        className="submit-vote-btn"
                        onClick={handleSubmit}
                        disabled={!selectedVote}
                    >
                        Submit Vote & See AI Analysis
                    </button>
                </>
            ) : (
                <div className="vote-result">
                    <div className="your-vote">
                        <span className="result-label">Your Vote:</span>
                        <span className={`result-badge vote-${userVote?.toLowerCase()}`}>
                            {voteOptions.find(o => o.value === userVote)?.emoji} {userVote}
                        </span>
                    </div>

                    {aiResult && (
                        <>
                            <div className="ai-vote">
                                <span className="result-label">AI Analysis:</span>
                                <span className={`result-badge vote-${aiResult.verdict?.toLowerCase()}`}>
                                    {voteOptions.find(o => o.value === aiResult.verdict)?.emoji} {aiResult.verdict}
                                </span>
                                <span className="ai-confidence">({aiResult.confidence}% confident)</span>
                            </div>

                            <div className={`match-indicator ${isMatch ? 'match' : 'no-match'}`}>
                                {isMatch ? (
                                    <>
                                        <span className="match-icon">🎯</span>
                                        <span>You agreed with the AI!</span>
                                    </>
                                ) : (
                                    <>
                                        <span className="match-icon">🤔</span>
                                        <span>You and AI have different opinions</span>
                                    </>
                                )}
                            </div>
                        </>
                    )}

                    <button className="reset-vote-btn" onClick={resetVote}>
                        Vote Again
                    </button>
                </div>
            )}
        </div>
    )
}

export default UserVote
