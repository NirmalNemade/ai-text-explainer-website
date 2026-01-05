import Navbar from '../components/Navbar';
import Threads from '../Threads';
import './Home.css';

const Home = () => {
    const handleDownload = () => {
        // Create download link
        const link = document.createElement('a');
        link.href = '/ai-text-explainer-v1.0.0.zip';
        link.download = 'ai-text-explainer-v1.0.0.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="home">
            <Navbar />

            {/* Hero Section with Threads Animation */}
            <section className="hero">
                {/* Threads Animation Background */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                    <Threads
                        color={[0.4, 0.49, 0.92]} // Purple color
                        amplitude={1}
                        distance={0}
                        enableMouseInteraction={true}
                    />
                </div>

                <div className="container hero-content-wrapper">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <span className="badge-icon">✨</span>
                            <span>Powered by Google Gemini AI</span>
                        </div>
                        <h1 className="hero-title">
                            Understand Any Text
                            <span className="gradient-text"> Instantly with AI</span>
                        </h1>
                        <p className="hero-subtitle">
                            Select any text on the web and get clear, AI-powered explanations with interactive chat.
                            Learn faster, understand deeper.
                        </p>
                        <div className="hero-buttons">
                            <a href="#download" className="btn-primary btn-large">
                                <span>Download Free Extension</span>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 13L5 8L6.41 6.59L9 9.17V2H11V9.17L13.59 6.59L15 8L10 13Z" fill="currentColor" />
                                    <path d="M17 16V18H3V16H17Z" fill="currentColor" />
                                </svg>
                            </a>
                            <a href="#how-it-works" className="btn-outline btn-large">
                                <span>See How It Works</span>
                            </a>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <div className="stat-number">100%</div>
                                <div className="stat-label">Free Forever</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">0</div>
                                <div className="stat-label">Data Collection</div>
                            </div>
                            <div className="stat">
                                <div className="stat-number">∞</div>
                                <div className="stat-label">Learning Potential</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="features">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Powerful Features</h2>
                        <p className="section-subtitle">Everything you need to understand the web better</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">📖</div>
                            <h3 className="feature-title">Instant Explanations</h3>
                            <p className="feature-description">
                                Select any text on any webpage and get clear, concise AI-powered explanations in seconds.
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">💬</div>
                            <h3 className="feature-title">Interactive Chat</h3>
                            <p className="feature-description">
                                Ask follow-up questions and dive deeper with natural conversation flow and context-aware responses.
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🎨</div>
                            <h3 className="feature-title">Beautiful Interface</h3>
                            <p className="feature-description">
                                Modern dark theme with smooth animations, glassmorphism effects, and intuitive design.
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🔒</div>
                            <h3 className="feature-title">Privacy First</h3>
                            <p className="feature-description">
                                Your API key is stored locally. No data collection. Direct API calls to Google. Open source.
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">⚡</div>
                            <h3 className="feature-title">Lightning Fast</h3>
                            <p className="feature-description">
                                Powered by Google's Gemini 2.5 Flash model for instant, accurate explanations.
                            </p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">🌐</div>
                            <h3 className="feature-title">Works Everywhere</h3>
                            <p className="feature-description">
                                Use on any website - articles, documentation, social media, research papers, and more.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="how-it-works">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">How It Works</h2>
                        <p className="section-subtitle">Get started in 3 simple steps</p>
                    </div>
                    <div className="steps">
                        <div className="step">
                            <div className="step-number">1</div>
                            <div className="step-content">
                                <h3 className="step-title">Select Text</h3>
                                <p className="step-description">
                                    Highlight any text on any webpage that you want to understand better.
                                </p>
                            </div>
                        </div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <div className="step-content">
                                <h3 className="step-title">Click to Explain</h3>
                                <p className="step-description">
                                    Click the floating "Explain with AI" button or use the right-click context menu.
                                </p>
                            </div>
                        </div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <div className="step-content">
                                <h3 className="step-title">Learn & Chat</h3>
                                <p className="step-description">
                                    Read the AI explanation and ask follow-up questions for deeper understanding.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Download Section */}
            <section id="download" className="download">
                <div className="container">
                    <div className="download-card">
                        <div className="download-content">
                            <h2 className="download-title">Ready to Start Learning?</h2>
                            <p className="download-subtitle">
                                Download the extension for free and get your Gemini API key to start understanding the web better.
                            </p>
                            <div className="download-buttons">
                                <button onClick={handleDownload} className="btn-primary btn-large">
                                    <span>Download Extension v1.0.0</span>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M10 13L5 8L6.41 6.59L9 9.17V2H11V9.17L13.59 6.59L15 8L10 13Z" fill="currentColor" />
                                        <path d="M17 16V18H3V16H17Z" fill="currentColor" />
                                    </svg>
                                </button>
                                <a href="/install" className="btn-outline btn-large">
                                    <span>Installation Guide</span>
                                </a>
                            </div>
                            <div className="download-info">
                                <div className="info-item">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M8 0L10.5 5.5L16 6.5L12 10.5L13 16L8 13L3 16L4 10.5L0 6.5L5.5 5.5L8 0Z" fill="currentColor" />
                                    </svg>
                                    <span>100% Free</span>
                                </div>
                                <div className="info-item">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M8 1C4.13 1 1 4.13 1 8C1 11.87 4.13 15 8 15C11.87 15 15 11.87 15 8C15 4.13 11.87 1 8 1ZM7 11.5L3.5 8L4.91 6.59L7 8.67L11.09 4.58L12.5 6L7 11.5Z" fill="currentColor" />
                                    </svg>
                                    <span>No Account Required</span>
                                </div>
                                <div className="info-item">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M8 1L2 4V7C2 10.5 4.5 13.75 8 15C11.5 13.75 14 10.5 14 7V4L8 1Z" fill="currentColor" />
                                    </svg>
                                    <span>Privacy Protected</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="faq">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Frequently Asked Questions</h2>
                        <p className="section-subtitle">Everything you need to know</p>
                    </div>
                    <div className="faq-grid">
                        <div className="faq-item">
                            <h3 className="faq-question">Is this extension really free?</h3>
                            <p className="faq-answer">
                                Yes! The extension is 100% free. You just need a free Gemini API key from Google AI Studio, which is also free to get started.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3 className="faq-question">How do I get a Gemini API key?</h3>
                            <p className="faq-answer">
                                Visit <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a>, sign in with your Google account, and click "Create API Key". It takes less than a minute!
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3 className="faq-question">Does this collect my data?</h3>
                            <p className="faq-answer">
                                No! Your API key is stored locally in Chrome's secure storage. We don't collect, store, or transmit any of your data. All requests go directly to Google's API.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3 className="faq-question">Which websites does it work on?</h3>
                            <p className="faq-answer">
                                It works on any website! Select text on articles, documentation, social media, research papers, or any other webpage.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3 className="faq-question">Can I ask follow-up questions?</h3>
                            <p className="faq-answer">
                                Absolutely! The extension includes an interactive chat feature where you can ask follow-up questions and get deeper insights.
                            </p>
                        </div>
                        <div className="faq-item">
                            <h3 className="faq-question">Is the code open source?</h3>
                            <p className="faq-answer">
                                Yes! All the code is visible and auditable. You can review exactly what the extension does before installing it.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <div className="logo">
                                <span className="logo-icon">🤖</span>
                                <span className="logo-text">AI Text Explainer</span>
                            </div>
                            <p className="footer-tagline">
                                Learn faster, understand deeper with AI-powered explanations.
                            </p>
                        </div>
                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>Product</h4>
                                <a href="#features">Features</a>
                                <a href="#how-it-works">How It Works</a>
                                <a href="#download">Download</a>
                                <a href="/install">Install Guide</a>
                            </div>
                            <div className="footer-column">
                                <h4>Resources</h4>
                                <a href="#faq">FAQ</a>
                                <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Get API Key</a>
                                <a href="https://ai.google.dev/docs" target="_blank" rel="noopener noreferrer">Gemini Docs</a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2026 AI Text Explainer. Built with ❤️ for better learning.</p>
                        <p className="footer-powered">Powered by Google Gemini AI</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
