import React from 'react'
import { useNavigate } from 'react-router'
import './landing.scss'

const features = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
            </svg>
        ),
        title: 'Technical Questions',
        desc: 'Get role-specific technical questions with model answers and interviewer intentions.',
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        ),
        title: 'Behavioral Questions',
        desc: 'Prepare for soft-skill questions tailored to the job and your background.',
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
        ),
        title: 'Prep Roadmap',
        desc: 'A day-by-day study plan focused on closing your skill gaps before the interview.',
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
            </svg>
        ),
        title: 'AI Resume Builder',
        desc: 'Generate a tailored, ATS-friendly resume PDF optimized for your target role.',
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
        ),
        title: 'Match Score',
        desc: 'Instantly see how well your profile matches the job description with a 0–100 score.',
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
        ),
        title: 'Skill Gap Analysis',
        desc: 'Know exactly what to work on — each gap flagged by severity so you prioritize right.',
    },
]

const steps = [
    { number: '01', title: 'Paste the Job Description', desc: 'Copy the full JD from any job board and paste it in.' },
    { number: '02', title: 'Upload Your Resume', desc: 'Upload a PDF resume or write a quick self-description.' },
    { number: '03', title: 'Get Your Strategy', desc: 'AI analyzes the match and builds your personalized plan in ~30 seconds.' },
]

const LandingPage = () => {
    const navigate = useNavigate()

    return (
        <div className='landing'>

            {/* ── Navbar ── */}
            <nav className='landing-nav'>
                <span className='landing-nav__brand'>Career<span className='accent'>Pilot</span></span>
                <div className='landing-nav__actions'>
                    <button className='nav-btn nav-btn--ghost' onClick={() => navigate('/login')}>Log in</button>
                    <button className='nav-btn nav-btn--primary' onClick={() => navigate('/register')}>Get Started</button>
                </div>
            </nav>

            {/* ── Hero ── */}
            <section className='hero'>
                <h1 className='hero__title'>
                    Ace Your Next Interview<br />
                    with <span className='accent'>AI-Powered</span> Prep
                </h1>
                <p className='hero__subtitle'>
                    Upload your resume, paste the job description — get a full interview strategy,
                    tailored questions, skill gap analysis, and a day-by-day roadmap in seconds.
                </p>
                <div className='hero__cta'>
                    <button className='cta-btn cta-btn--primary' onClick={() => navigate('/register')}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z" />
                        </svg>
                        Start for Free
                    </button>
                    <button className='cta-btn cta-btn--ghost' onClick={() => navigate('/login')}>
                        I already have an account
                    </button>
                </div>

            </section>

            {/* ── How it works ── */}
            <section className='steps-section'>
                <h2 className='section-title'>How it works</h2>
                <p className='section-sub'>Three steps to a winning interview strategy</p>
                <div className='steps'>
                    {steps.map((step, i) => (
                        <div key={i} className='step-card'>
                            <span className='step-card__number'>{step.number}</span>
                            <h3 className='step-card__title'>{step.title}</h3>
                            <p className='step-card__desc'>{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Features ── */}
            <section className='features-section'>
                <h2 className='section-title'>Everything you need to prepare</h2>
                <p className='section-sub'>One report. All the intel.</p>
                <div className='features-grid'>
                    {features.map((f, i) => (
                        <div key={i} className='feature-card'>
                            <span className='feature-card__icon'>{f.icon}</span>
                            <h3 className='feature-card__title'>{f.title}</h3>
                            <p className='feature-card__desc'>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className='cta-banner'>
                <h2>Ready to walk in prepared?</h2>
                <p>Join and generate your first interview strategy in under a minute.</p>
                <button className='cta-btn cta-btn--primary' onClick={() => navigate('/register')}>
                    Get Started Free
                </button>
            </section>

            {/* ── Footer ── */}
            <footer className='landing-footer'>
                <span className='landing-nav__brand'>Career<span className='accent'>Pilot</span></span>
                <div className='landing-footer__links'>
                    <a href='#'>Privacy Policy</a>
                    <a href='#'>Terms of Service</a>
                    <a href='#'>Help Center</a>
                </div>
            </footer>

        </div>
    )
}

export default LandingPage
