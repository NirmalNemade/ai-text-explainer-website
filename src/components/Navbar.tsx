import { Link } from 'react-router-dom';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="nav-content">
                    <Link to="/" className="logo">
                        <span className="logo-icon">🤖</span>
                        <span className="logo-text">AI Text Explainer</span>
                    </Link>

                    <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
                        <a href="#features" onClick={() => scrollToSection('features')}>Features</a>
                        <a href="#how-it-works" onClick={() => scrollToSection('how-it-works')}>How It Works</a>
                        <a href="#faq" onClick={() => scrollToSection('faq')}>FAQ</a>
                        <Link to="/install" className="btn-secondary">Install Guide</Link>
                        <a href="#download" onClick={() => scrollToSection('download')} className="btn-primary">Download</a>
                    </div>

                    <button
                        className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
