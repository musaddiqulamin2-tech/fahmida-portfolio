
"use client";

import React from "react";

export default function Home() {

    const [showTop, setShowTop] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setShowTop(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <main>
            {/* HERO */}

            <section className="hero" id="home">

                <div className="hero-content">

                    <div className="hero-badge">
                        <span className="online-dot"></span>
                        WELCOME TO MY PORTFOLIO
                    </div>

                    <h1>
                        Hi, I'm <span>Fahmida Farhin</span>
                    </h1>

                    <h2>
                        B.Sc Nursing <span>Professional</span>
                    </h2>

                    <p className="hero-description">
                        A dedicated and compassionate nursing professional
                        passionate about delivering quality patient care,
                        promoting health and creating a positive impact
                        in people's lives.
                    </p>

                    <div className="hero-buttons">

                        <a href="#about" className="primary-btn">
                            Explore My Profile ↗
                        </a>

                        <a href="#contact" className="outline-btn">
                            Get In Touch
                        </a>

                    </div>

                    <div className="hero-info">

                        <div>
                            <h3>B.Sc Nursing</h3>
                            <p>Qualification</p>
                        </div>

                        <div>
                            <h3>NEIGRIHMS</h3>
                            <p>Institution</p>
                        </div>

                        <div>
                            <h3>Patient Care</h3>
                            <p>Professional Focus</p>
                        </div>

                    </div>

                </div>

                <div className="hero-image">

                    <div className="image-decoration"></div>

                    <div className="image-frame">
                        <img
                            src="/fahmida.jpg"
                            alt="Fahmida Nursing Professional"
                        />
                    </div>

                    <div className="image-label">
                        <span>✚</span>
                        <div>
                            <strong>Care With Compassion</strong>
                            <small>Dedicated to Healthcare</small>
                        </div>
                    </div>

                </div>

            </section>


            {/* ABOUT */}
            <section className="section about" id="about">
                <p className="tag">GET TO KNOW ME</p>
                <h2 className="section-title">
                    About <span>Me</span>
                </h2>

                <p className="section-description">
                    I am Fahmida, a dedicated B.Sc Nursing professional
                    with a passion for patient care and healthcare.
                    I believe in treating every patient with dignity,
                    kindness and respect. My goal is to continuously
                    improve my nursing knowledge and skills while
                    contributing to better healthcare services.
                </p>

                <div className="about-cards">
                    <div className="info-card">
                        <span>01</span>
                        <h3>My Mission</h3>
                        <p>
                            Providing compassionate and quality nursing
                            care to every patient.
                        </p>
                    </div>

                    <div className="info-card">
                        <span>02</span>
                        <h3>My Vision</h3>
                        <p>
                            Growing as a skilled healthcare professional
                            and serving society.
                        </p>
                    </div>

                    <div className="info-card">
                        <span>03</span>
                        <h3>My Values</h3>
                        <p>
                            Compassion, responsibility, teamwork and
                            professional ethics.
                        </p>
                    </div>
                </div>
            </section>

            {/* EDUCATION */}
            <section className="section education" id="education">
                <p className="tag">MY QUALIFICATIONS</p>
                <h2 className="section-title">
                    Education <span>Journey</span>
                </h2>

                <div className="timeline">
                    <div className="timeline-card">
                        <span>🎓</span>
                        <div>
                            <h3>B.Sc Nursing</h3>
                            <h4>NEIGRIHMS, Shillong, Meghalaya</h4>
                            <p>NEHU Affiliated</p>
                            <small>Academic Qualification</small>
                        </div>
                    </div>

                    <div className="timeline-card">
                        <span>📚</span>
                        <div>
                            <h3>Higher Secondary (10+2)</h3>
                            <h4>Dhing Navodayan</h4>
                            <p>Successfully Completed</p>
                            <small>Higher Secondary Education</small>
                        </div>
                    </div>
                </div>
            </section>

            {/* SKILLS */}
            <section className="section" id="skills">
                <p className="tag">WHAT I CAN DO</p>
                <h2 className="section-title">
                    Professional <span>Skills</span>
                </h2>

                <div className="skills-grid">
                    {[
                        "Patient Care",
                        "Communication",
                        "Teamwork",
                        "Patient Monitoring",
                        "Time Management",
                        "First Aid Knowledge",
                        "Clinical Responsibility",
                        "Healthcare Ethics"
                    ].map((skill, index) => (
                        <div className="skill-card" key={index}>
                            <span>✚</span>
                            {skill}
                        </div>
                    ))}
                </div>
            </section>

            {/* EXPERIENCE */}
            <section className="section experience" id="experience">
                <p className="tag">PRACTICAL LEARNING</p>
                <h2 className="section-title">
                    Experience & <span>Training</span>
                </h2>

                <div className="experience-card">
                    <div className="experience-icon">✚</div>
                    <div>
                        <h3>Rahat Hospital</h3>
                        <p>
                            Hospital-based experience and practical
                            exposure in a healthcare environment.
                        </p>
                        <span>Healthcare Training & Experience</span>
                    </div>
                </div>
            </section>

            {/* CERTIFICATES */}
            <section className="section" id="certificates">
                <p className="tag">MY ACHIEVEMENTS</p>
                <h2 className="section-title">
                    Certificates & <span>Achievements</span>
                </h2>

                <div className="certificate-card">
                    <div className="certificate-icon">🏅</div>
                    <h3>Professional Certificates</h3>
                    <p>
                        Certificates and academic achievements
                        will be displayed here.
                    </p>
                </div>
            </section>

            {/* CONTACT SECTION */}
            <section className="section contact" id="contact">
                <p className="tag">LET'S CONNECT</p>

                <h2 className="section-title">
                    Get In <span>Touch</span>
                </h2>

                <p>
                    Feel free to contact me for professional
                    opportunities and collaborations.
                </p>

                <div className="contact-grid">

                    <div className="contact-card">
                        <div className="contact-icon">✉</div>
                        <h3>Email Address</h3>
                        <p>your-email@gmail.com</p>
                        <a className="contact-btn" href="mailto:your-email@gmail.com">
                            Send Email ↗
                        </a>
                    </div>

                    <div className="contact-card">
                        <div className="contact-icon contact-icon-phone" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Phone">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                        </div>
                        <h3>Phone Number</h3>
                        <p>
                            <a className="contact-phone-link" href="tel:+916901451594">
                                +91 69014 51594
                            </a>
                        </p>
                        <a className="contact-btn" href="tel:+916901451594">
                            Call Now ↗
                        </a>
                    </div>

                </div>
            </section>

            {showTop && (
                <button
                    className="back-to-top"
                    onClick={() =>
                        window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                        })
                    }
                    aria-label="Back to top"
                >
                    ↑
                </button>
            )}


        </main>
    );
}
