import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Removed unused import 
// Plan said Vanilla CSS. I installed framer-motion.
// I will use CSS Modules or just BEM in plain CSS.
// Let's stick to simple CSS or Inline styles for quick iteration, or better: CSS Modules. 
// Actually, simple BEM with the global CSS I set up is fine for this scale, or a separate CSS file.
// Let's use inline styles for dynamic stuff and classes for static.

import '../styles/Navigation.css'; // I need to create this

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-content">
                <div className="logo">
                    <span className="logo-text">한식</span>
                    <span className="logo-sub">HANSIK</span>
                </div>
                <ul className="nav-links">
                    <li><a href="#about">소개</a></li>
                    <li><a href="#menu">메뉴</a></li>
                    <li><a href="#philosophy">철학</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navigation;
