import { Link } from 'react-router-dom'

function HowItWorks() {
    const steps = [
        {
            number: "01",
            icon: "📝",
            title: "Paste Your Article",
            description: "Copy and paste any news article, social media post, or text you want to verify into our detector."
        },
        {
            number: "02",
            icon: "🗳️",
            title: "Cast Your Vote",
            description: "Before the AI analyzes, tell us what YOU think - is it real, fake, or uncertain? Test your instincts!"
        },
        {
            number: "03",
            icon: "🤖",
            title: "AI Analysis",
            description: "Our local AI model analyzes the text for manipulation patterns, credibility indicators, and red flags."
        },
        {
            number: "04",
            icon: "📊",
            title: "Get Results",
            description: "See the verdict, confidence score, and detailed explanation. Compare your vote with the AI's analysis!"
        }
    ]

    const indicators = [
        { icon: "🚩", title: "Sensational Language", desc: "ALL CAPS, excessive punctuation!!!", type: "fake" },
        { icon: "😱", title: "Emotional Manipulation", desc: "Fear, outrage, or shock tactics", type: "fake" },
        { icon: "❓", title: "Missing Sources", desc: "No citations or vague references", type: "fake" },
        { icon: "✅", title: "Named Sources", desc: "Specific, verifiable references", type: "real" },
        { icon: "📅", title: "Specific Details", desc: "Dates, locations, names included", type: "real" },
        { icon: "⚖️", title: "Balanced Tone", desc: "Multiple perspectives presented", type: "real" },
    ]

    return (
        <div className="how-it-works-page">
            <section className="page-hero">
                <h1>How DETECTIFY Works</h1>
                <p>Understanding our AI-powered fake news detection process</p>
            </section>

            <section className="steps-section">
                <h2 className="section-title">Simple 4-Step Process</h2>
                <div className="steps-container">
                    {steps.map((step, index) => (
                        <div key={index} className="step-card">
                            <div className="step-number">{step.number}</div>
                            <div className="step-icon">{step.icon}</div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                            {index < steps.length - 1 && <div className="step-connector"></div>}
                        </div>
                    ))}
                </div>
            </section>

            <section className="indicators-section">
                <h2 className="section-title">What We Look For</h2>
                <div className="indicators-grid">
                    <div className="indicators-column">
                        <h3 className="column-title fake-title">🚨 Red Flags (Fake)</h3>
                        {indicators.filter(i => i.type === 'fake').map((ind, index) => (
                            <div key={index} className="indicator-item fake">
                                <span className="indicator-icon">{ind.icon}</span>
                                <div>
                                    <strong>{ind.title}</strong>
                                    <p>{ind.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="indicators-column">
                        <h3 className="column-title real-title">✅ Credibility Signs (Real)</h3>
                        {indicators.filter(i => i.type === 'real').map((ind, index) => (
                            <div key={index} className="indicator-item real">
                                <span className="indicator-icon">{ind.icon}</span>
                                <div>
                                    <strong>{ind.title}</strong>
                                    <p>{ind.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tech-section">
                <h2 className="section-title">The Technology</h2>
                <div className="tech-grid">
                    <div className="tech-card">
                        <div className="tech-icon">🧠</div>
                        <h3>Local AI Models</h3>
                        <p>Uses Ollama to run powerful language models directly on your computer. No data sent to external servers.</p>
                    </div>
                    <div className="tech-card">
                        <div className="tech-icon">🔐</div>
                        <h3>Privacy First</h3>
                        <p>Your articles are analyzed locally and never stored or transmitted anywhere.</p>
                    </div>
                    <div className="tech-card">
                        <div className="tech-icon">⚡</div>
                        <h3>Fast & Efficient</h3>
                        <p>Optimized prompts and model settings for quick, accurate analysis.</p>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <h2>Ready to Try It?</h2>
                <p>Put our detector to the test with any article you're curious about.</p>
                <Link to="/detector" className="btn btn-primary btn-large">
                    Start Detecting →
                </Link>
            </section>
        </div>
    )
}

export default HowItWorks
