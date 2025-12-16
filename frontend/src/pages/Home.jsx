import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'

function Home() {
    const newsRef = useRef(null)

    // Sample trending news for animation
    const trendingNews = [
        { title: "Scientists Discover New Species in Deep Ocean", category: "Science", real: true },
        { title: "Stock Markets Hit Record Highs Amid Economic Recovery", category: "Finance", real: true },
        { title: "SHOCKING: Celebrity Reveals SECRET That Will Change Everything!", category: "Entertainment", real: false },
        { title: "New Climate Report Shows Urgent Need for Action", category: "Environment", real: true },
        { title: "You Won't BELIEVE What This Politician Said!", category: "Politics", real: false },
        { title: "Tech Giants Announce Revolutionary AI Breakthrough", category: "Technology", real: true },
        { title: "MIRACLE Cure Found - Doctors HATE This!", category: "Health", real: false },
        { title: "International Summit Addresses Global Trade Agreements", category: "World", real: true },
    ]

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                    }
                })
            },
            { threshold: 0.1 }
        )

        const newsItems = document.querySelectorAll('.news-card')
        newsItems.forEach((item) => observer.observe(item))

        return () => observer.disconnect()
    }, [])

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-background">
                    <div className="floating-shape shape-1"></div>
                    <div className="floating-shape shape-2"></div>
                    <div className="floating-shape shape-3"></div>
                    <div className="floating-shape shape-4"></div>
                </div>

                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="badge-icon">🛡️</span>
                        <span>AI-Powered Protection</span>
                    </div>

                    <h1 className="hero-title">
                        <span className="title-line">Stop Fake News</span>
                        <span className="title-line gradient-text">Before It Spreads</span>
                    </h1>

                    <p className="hero-description">
                        Use advanced AI to analyze any news article instantly.
                        Protect yourself and your community from misinformation.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/detector" className="btn btn-primary">
                            <span>🔍</span>
                            Start Detecting
                        </Link>
                        <Link to="/how-it-works" className="btn btn-secondary">
                            <span>📖</span>
                            Learn More
                        </Link>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">99%</span>
                            <span className="stat-label">Accuracy Rate</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">10K+</span>
                            <span className="stat-label">Articles Analyzed</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">100%</span>
                            <span className="stat-label">Private & Local</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="detector-preview">
                        <div className="preview-header">
                            <div className="preview-dots">
                                <span></span><span></span><span></span>
                            </div>
                            <span className="preview-title">DETECTIFY</span>
                        </div>
                        <div className="preview-content">
                            <div className="preview-verdict real">
                                <span>✅</span> REAL
                            </div>
                            <div className="preview-bar">
                                <div className="preview-bar-fill" style={{ width: '87%' }}></div>
                            </div>
                            <span className="preview-confidence">87% Confidence</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <h2 className="section-title">Why Choose DETECTIFY?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🔒</div>
                        <h3>100% Private</h3>
                        <p>All analysis happens locally on your machine. Your data never leaves your computer.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3>Instant Analysis</h3>
                        <p>Get results in seconds with our optimized AI that runs directly on your hardware.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🎯</div>
                        <h3>Highly Accurate</h3>
                        <p>Advanced language models trained to identify manipulation and misinformation patterns.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🗳️</div>
                        <h3>Interactive Voting</h3>
                        <p>Test your own judgment! Vote on articles and compare your opinion with AI analysis.</p>
                    </div>
                </div>
            </section>

            {/* Trending News Section */}
            <section className="trending-section" ref={newsRef}>
                <h2 className="section-title">Can You Spot The Fake?</h2>
                <p className="section-subtitle">Scroll through these headlines. Some are real, some are fake. Can you tell the difference?</p>

                <div className="news-scroll-container">
                    <div className="news-grid">
                        {trendingNews.map((news, index) => (
                            <div
                                key={index}
                                className={`news-card ${news.real ? 'real-news' : 'fake-news'}`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <span className="news-category">{news.category}</span>
                                <h3 className="news-title">{news.title}</h3>
                                <div className="news-indicator">
                                    {news.real ? (
                                        <span className="indicator-real">✅ Likely Real</span>
                                    ) : (
                                        <span className="indicator-fake">❌ Likely Fake</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="cta-section">
                    <h3>Ready to become a misinformation detective?</h3>
                    <Link to="/detector" className="btn btn-primary btn-large">
                        Try The Detector Now →
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Home
