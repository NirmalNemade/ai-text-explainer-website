import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Install.css';

const Install = () => {
    return (
        <div className="install-page">
            <Navbar />

            <section className="install-guide">
                <div className="container">
                    <div className="guide-header">
                        <h1 className="guide-title">Installation Guide</h1>
                        <p className="guide-subtitle">Get up and running in just a few minutes</p>
                    </div>

                    <div className="install-steps">
                        {/* Step 1 */}
                        <div className="install-step">
                            <div className="step-header">
                                <div className="step-badge">1</div>
                                <h2 className="step-heading">Download the Extension</h2>
                            </div>
                            <div className="step-content">
                                <p>Click the download button to get the latest version of the extension:</p>
                                <Link to="/#download" className="btn-primary btn-large" style={{ margin: '1rem 0', display: 'inline-flex' }}>
                                    <span>Download Extension v1.0.0</span>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M10 13L5 8L6.41 6.59L9 9.17V2H11V9.17L13.59 6.59L15 8L10 13Z" fill="currentColor" />
                                        <path d="M17 16V18H3V16H17Z" fill="currentColor" />
                                    </svg>
                                </Link>
                                <p>The file will be saved as <code>ai-text-explainer-v1.0.0.zip</code> in your downloads folder.</p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="install-step">
                            <div className="step-header">
                                <div className="step-badge">2</div>
                                <h2 className="step-heading">Extract the ZIP File</h2>
                            </div>
                            <div className="step-content">
                                <p>Extract the downloaded ZIP file to a permanent location on your computer:</p>
                                <ol>
                                    <li>Locate the downloaded <code>ai-text-explainer-v1.0.0.zip</code> file</li>
                                    <li>Right-click on the file and select "Extract All..." (Windows) or double-click (Mac)</li>
                                    <li>Choose a permanent location (e.g., Documents/ChromeExtensions/)</li>
                                    <li>Click "Extract"</li>
                                </ol>
                                <div className="warning-box">
                                    <div className="warning-box-title">
                                        <span>⚠️</span>
                                        <span>Important</span>
                                    </div>
                                    <div className="info-box-content">
                                        Do not delete the extracted folder! Chrome needs to access these files to run the extension.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="install-step">
                            <div className="step-header">
                                <div className="step-badge">3</div>
                                <h2 className="step-heading">Load Extension in Chrome</h2>
                            </div>
                            <div className="step-content">
                                <p>Install the extension in Chrome using Developer Mode:</p>
                                <ol>
                                    <li>Open Google Chrome</li>
                                    <li>Type <code>chrome://extensions/</code> in the address bar and press Enter</li>
                                    <li>Enable "Developer mode" by clicking the toggle in the top-right corner</li>
                                    <li>Click "Load unpacked" button</li>
                                    <li>Navigate to the extracted folder and select it</li>
                                    <li>Click "Select Folder"</li>
                                </ol>
                                <div className="info-box">
                                    <div className="info-box-title">
                                        <span>💡</span>
                                        <span>Tip</span>
                                    </div>
                                    <div className="info-box-content">
                                        You should now see the AI Text Explainer extension in your extensions list with a green "On" toggle.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="install-step">
                            <div className="step-header">
                                <div className="step-badge">4</div>
                                <h2 className="step-heading">Get Your Gemini API Key</h2>
                            </div>
                            <div className="step-content">
                                <p>You need a free Gemini API key to use the extension:</p>
                                <ol>
                                    <li>Visit <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a></li>
                                    <li>Sign in with your Google account</li>
                                    <li>Click "Create API Key" button</li>
                                    <li>Select "Create API key in new project" (or choose an existing project)</li>
                                    <li>Copy your API key (it will look like: <code>AIza...</code>)</li>
                                </ol>
                                <div className="info-box">
                                    <div className="info-box-title">
                                        <span>🆓</span>
                                        <span>Free Tier</span>
                                    </div>
                                    <div className="info-box-content">
                                        Google offers a generous free tier for the Gemini API. Perfect for personal use!
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 5 */}
                        <div className="install-step">
                            <div className="step-header">
                                <div className="step-badge">5</div>
                                <h2 className="step-heading">Configure the Extension</h2>
                            </div>
                            <div className="step-content">
                                <p>Enter your API key in the extension settings:</p>
                                <ol>
                                    <li>Click the extension icon (🤖) in your Chrome toolbar</li>
                                    <li>Click the settings icon (⚙️) in the popup</li>
                                    <li>Paste your Gemini API key in the "API Key" field</li>
                                    <li>Click "Save Settings"</li>
                                    <li>(Optional) Click "Test Connection" to verify it works</li>
                                </ol>
                                <div className="info-box">
                                    <div className="info-box-title">
                                        <span>🔒</span>
                                        <span>Privacy</span>
                                    </div>
                                    <div className="info-box-content">
                                        Your API key is stored locally in Chrome's secure storage and never shared with anyone.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 6 */}
                        <div className="install-step">
                            <div className="step-header">
                                <div className="step-badge">6</div>
                                <h2 className="step-heading">Start Learning!</h2>
                            </div>
                            <div className="step-content">
                                <p>You're all set! Here's how to use the extension:</p>
                                <ol>
                                    <li>Go to any webpage</li>
                                    <li>Select any text you want to understand</li>
                                    <li>Click the "Explain with AI" button that appears</li>
                                    <li>Or right-click and select "Explain with AI"</li>
                                    <li>Read the explanation and ask follow-up questions!</li>
                                </ol>
                                <div className="info-box">
                                    <div className="info-box-title">
                                        <span>🎉</span>
                                        <span>You're Ready!</span>
                                    </div>
                                    <div className="info-box-content">
                                        Start exploring the web with your new AI-powered learning assistant!
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Troubleshooting Section */}
            <section className="troubleshooting">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Troubleshooting</h2>
                        <p className="section-subtitle">Common issues and solutions</p>
                    </div>
                    <div className="troubleshooting-grid">
                        <div className="trouble-item">
                            <h3 className="trouble-title">Extension Not Loading</h3>
                            <p className="trouble-solution">
                                Make sure Developer Mode is enabled in chrome://extensions/ and that you selected the correct folder when loading unpacked.
                            </p>
                        </div>
                        <div className="trouble-item">
                            <h3 className="trouble-title">API Key Not Working</h3>
                            <p className="trouble-solution">
                                Double-check that you copied the entire API key from Google AI Studio. It should start with "AIza". Try generating a new key if issues persist.
                            </p>
                        </div>
                        <div className="trouble-item">
                            <h3 className="trouble-title">Button Not Appearing</h3>
                            <p className="trouble-solution">
                                Refresh the webpage after installing the extension. The button only appears when you select text on a page.
                            </p>
                        </div>
                        <div className="trouble-item">
                            <h3 className="trouble-title">Rate Limit Error</h3>
                            <p className="trouble-solution">
                                You've made too many requests in a short time. Wait a few moments before trying again. Consider the free tier limits.
                            </p>
                        </div>
                        <div className="trouble-item">
                            <h3 className="trouble-title">Extension Disappeared</h3>
                            <p className="trouble-solution">
                                If you moved or deleted the extension folder, Chrome can't find it. Re-extract the ZIP file and load it again.
                            </p>
                        </div>
                        <div className="trouble-item">
                            <h3 className="trouble-title">No Response from AI</h3>
                            <p className="trouble-solution">
                                Check your internet connection and verify your API key is correctly entered in settings. Test the connection using the "Test Connection" button.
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
                                <Link to="/#features">Features</Link>
                                <Link to="/#how-it-works">How It Works</Link>
                                <Link to="/#download">Download</Link>
                                <Link to="/install">Install Guide</Link>
                            </div>
                            <div className="footer-column">
                                <h4>Resources</h4>
                                <Link to="/#faq">FAQ</Link>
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

export default Install;
