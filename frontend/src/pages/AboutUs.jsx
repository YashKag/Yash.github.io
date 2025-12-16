function AboutUs() {
    const team = [
        { name: "AI Engine", role: "Local Ollama Models", icon: "🤖" },
        { name: "React Frontend", role: "Modern UI/UX", icon: "⚛️" },
        { name: "Python Backend", role: "API & Processing", icon: "🐍" },
    ]

    return (
        <div className="about-page">
            <section className="page-hero">
                <h1>About DETECTIFY</h1>
                <p>Fighting misinformation with local AI technology</p>
            </section>

            <section className="mission-section">
                <div className="mission-content">
                    <h2>🎯 Our Mission</h2>
                    <p>
                        In an age of information overload, distinguishing fact from fiction has become
                        increasingly challenging. DETECTIFY was created to empower individuals with
                        AI-powered tools to analyze news content and make informed decisions.
                    </p>
                    <p>
                        Unlike cloud-based solutions, DETECTIFY runs entirely on your local machine,
                        ensuring your privacy while providing powerful misinformation detection capabilities.
                    </p>
                </div>
            </section>

            <section className="values-section">
                <h2 className="section-title">Our Values</h2>
                <div className="values-grid">
                    <div className="value-card">
                        <div className="value-icon">🔒</div>
                        <h3>Privacy</h3>
                        <p>Your data stays on your machine. We never collect, store, or transmit your content.</p>
                    </div>
                    <div className="value-card">
                        <div className="value-icon">🎓</div>
                        <h3>Education</h3>
                        <p>We aim to teach critical thinking skills, not just provide answers.</p>
                    </div>
                    <div className="value-card">
                        <div className="value-icon">🌐</div>
                        <h3>Accessibility</h3>
                        <p>Free and open-source technology available to everyone.</p>
                    </div>
                    <div className="value-card">
                        <div className="value-icon">⚖️</div>
                        <h3>Objectivity</h3>
                        <p>Non-partisan analysis focused on journalistic standards, not political bias.</p>
                    </div>
                </div>
            </section>

            <section className="tech-stack-section">
                <h2 className="section-title">Built With</h2>
                <div className="tech-stack-grid">
                    {team.map((item, index) => (
                        <div key={index} className="tech-stack-card">
                            <span className="tech-stack-icon">{item.icon}</span>
                            <h3>{item.name}</h3>
                            <p>{item.role}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="faq-section">
                <h2 className="section-title">Frequently Asked Questions</h2>
                <div className="faq-list">
                    <div className="faq-item">
                        <h3>Is DETECTIFY 100% accurate?</h3>
                        <p>No AI system is perfect. DETECTIFY is a tool to assist your judgment, not replace it. Always verify important information through multiple sources.</p>
                    </div>
                    <div className="faq-item">
                        <h3>What models does it use?</h3>
                        <p>DETECTIFY uses Ollama to run various language models (like Llama, Mistral, etc.) locally on your computer.</p>
                    </div>
                    <div className="faq-item">
                        <h3>Is my data shared?</h3>
                        <p>Absolutely not. All processing happens locally. Your content never leaves your machine.</p>
                    </div>
                    <div className="faq-item">
                        <h3>Can I use it offline?</h3>
                        <p>Yes! Once Ollama and a model are installed, DETECTIFY works completely offline.</p>
                    </div>
                </div>
            </section>

            <section className="contact-section">
                <h2>Open Source Project</h2>
                <p>DETECTIFY is an open-source project. Feel free to contribute, report issues, or suggest improvements!</p>
                <div className="social-links">
                    <span className="social-badge">🌟 MIT License</span>
                    <span className="social-badge">💻 Made with ❤️</span>
                </div>
            </section>
        </div>
    )
}

export default AboutUs
