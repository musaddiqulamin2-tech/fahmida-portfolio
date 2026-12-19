
"use client";

import React, { useState } from "react";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        ["HOME", "#home"],
        ["ABOUT", "#about"],
        ["EDUCATION", "#education"],
        ["SKILLS", "#skills"],
        ["EXPERIENCE", "#experience"],
        ["CERTIFICATES", "#certificates"],
        ["CONTACT", "#contact"],
    ];

    return (
        <header className="header">
            <a
                href="#home"
                className="logo"
                onClick={() => setMenuOpen(false)}
            >
                <span className="doctor-icon">👩‍⚕️</span>
                FAHMIDA FARHIN<span>.</span>
            </a>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            <nav className={menuOpen ? "nav-open" : ""}>
                {navLinks.map(([name, link]) => (
                    <a
                        key={name}
                        href={link}
                        onClick={() => setMenuOpen(false)}
                    >
                        {name}
                    </a>
                ))}
            </nav>

            <a
                href="#contact"
                className="header-btn"
                onClick={() => setMenuOpen(false)}
            >
                Hire Me ↗
            </a>
        </header>
    );
}
