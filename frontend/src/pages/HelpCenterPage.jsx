import { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    category: 'Getting Started',
    question: 'How do I start analyzing my skills?',
    answer:
      'Begin by choosing your target career on the "Choose career" page (e.g. Python Developer, Full-Stack Developer, or Data Analyst). Next, navigate to "Rate my skills" to evaluate your current proficiency from level 1 (Beginner) to 5 (Expert). Finally, run the "Skill-gap analysis" to discover your readiness score and personalized priorities.',
  },
  {
    category: 'Getting Started',
    question: 'Can I change my target career later?',
    answer:
      'Yes! You can switch your target career at any time on the "Choose career" or "Profile" page. Your self-ratings and quiz results are saved and will automatically be re-evaluated against the new career requirements.',
  },
  {
    category: 'Readiness Scoring',
    question: 'How is the Readiness Score (0-100%) calculated?',
    answer:
      'The readiness score is a weighted percentage calculated by comparing your current skill level against the required level for your chosen career. High-importance skills (importance 3) carry three times the weight of low-importance skills (importance 1). Skills you have not yet rated count as level 0 until assessed.',
  },
  {
    category: 'Readiness Scoring',
    question: 'What do the 5 skill levels represent?',
    answer:
      'Level 1 (Beginner): Familiar with core terms and syntax. Level 2 (Basic): Able to write simple scripts and solve elementary problems. Level 3 (Intermediate): Independently builds functional modules and debugs common errors. Level 4 (Advanced): Architectures features, optimizes performance, and understands best practices. Level 5 (Expert): Deep systems knowledge, complex problem-solving, and mentoring ability.',
  },
  {
    category: 'Quizzes & Evidence',
    question: 'How does the Skill Quiz work?',
    answer:
      'Every skill features a 10-question multiple-choice assessment ordered from fundamentals to advanced scenarios. Your score estimates your practical ability (levels 1 to 4), shows question-by-question answers, and lets you update your self-rating with verified evidence.',
  },
  {
    category: 'Weekly Planner',
    question: 'How does the Auto-Plan feature work in the Weekly Planner?',
    answer:
      'The auto-planner looks at your active roadmap items (or target career skills) and distributes focused study sessions across the remaining days of your week to match your weekly study-hours goal. You can also add custom sessions, mark sessions done, adjust duration, or reset the schedule at any time.',
  },
  {
    category: 'Weekly Planner',
    question: 'Can I use the Weekly Planner without generating a roadmap first?',
    answer:
      'Yes! If you have not created a roadmap yet, clicking "Auto-plan" will automatically generate intelligent foundation study drills and coding practice sessions based on your target career skills.',
  },
  {
    category: 'Roadmaps',
    question: 'What is an AI Roadmap?',
    answer:
      'An AI Roadmap groups your skill gaps into logical phases (from foundational concepts to advanced implementation). Each roadmap item contains clear learning objectives, estimated duration based on your weekly study hours, and curated free learning resources tailored to your preferred format (video, reading, or hands-on practice).',
  },
  {
    category: 'Troubleshooting',
    question: 'Does the application work offline or without external database setup?',
    answer:
      'Yes! The analyzer includes a resilient in-memory SQLite database pre-loaded with all career models, skill taxonomies, and question banks. If an external MySQL database is not connected, the in-memory engine takes over seamlessly with zero configuration required.',
  },
];

const CAREERS = [
  {
    title: 'Python Developer',
    desc: 'Builds automation scripts, backend services, and data tools using Python.',
    coreSkills: ['Python', 'OOP', 'Data Structures', 'SQL', 'REST APIs', 'Git'],
    avgWeeks: '12 - 16 weeks',
  },
  {
    title: 'Full-Stack Developer',
    desc: 'Develops complete web applications from interactive UI to servers and databases.',
    coreSkills: ['React', 'JavaScript', 'Node.js', 'Express', 'SQL', 'HTML/CSS'],
    avgWeeks: '16 - 24 weeks',
  },
  {
    title: 'Frontend Developer',
    desc: 'Crafts responsive, accessible user interfaces using modern web standards.',
    coreSkills: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design'],
    avgWeeks: '12 - 18 weeks',
  },
  {
    title: 'Backend Developer',
    desc: 'Engineers robust server APIs, microservices, authentication, and database schemas.',
    coreSkills: ['Node.js', 'REST APIs', 'SQL', 'Database Design', 'Authentication'],
    avgWeeks: '14 - 20 weeks',
  },
  {
    title: 'Data Analyst',
    desc: 'Transforms raw numbers into meaningful business insights and dashboards.',
    coreSkills: ['SQL', 'Excel', 'Statistics', 'Data Visualization', 'Pandas & NumPy'],
    avgWeeks: '12 - 16 weeks',
  },
  {
    title: 'AI/ML Engineer',
    desc: 'Develops machine learning models and data pipelines for intelligent apps.',
    coreSkills: ['Python', 'Machine Learning', 'Scikit-learn', 'Statistics', 'Pandas'],
    avgWeeks: '20 - 28 weeks',
  },
  {
    title: 'DevOps Engineer',
    desc: 'Automates CI/CD pipelines, containers, cloud deployments, and observability.',
    coreSkills: ['Linux', 'Docker', 'CI/CD Pipelines', 'Kubernetes', 'Terraform', 'Cloud'],
    avgWeeks: '16 - 22 weeks',
  },
  {
    title: 'Cybersecurity Analyst',
    desc: 'Monitors threats, protects networks, evaluates CVEs, and leads incident response.',
    coreSkills: ['Network Security', 'Vulnerability Assessment', 'Incident Response', 'Linux', 'Auth'],
    avgWeeks: '16 - 22 weeks',
  },
  {
    title: 'Cloud Architect',
    desc: 'Designs fault-tolerant distributed cloud infrastructure, networking, and IaC.',
    coreSkills: ['Cloud Fundamentals', 'Cloud Architecture', 'Infrastructure as Code', 'Kubernetes', 'Security'],
    avgWeeks: '18 - 24 weeks',
  },
  {
    title: 'Mobile App Developer',
    desc: 'Builds smooth cross-platform iOS and Android applications connected to REST APIs.',
    coreSkills: ['React Native', 'Mobile UI & Navigation', 'JavaScript', 'TypeScript', 'REST APIs'],
    avgWeeks: '14 - 20 weeks',
  },
  {
    title: 'UI/UX Engineer',
    desc: 'Crafts accessible design systems, interactive prototypes, and responsive frontend UI.',
    coreSkills: ['UI/UX Principles', 'Wireframing & Prototyping', 'Web Accessibility', 'CSS', 'React'],
    avgWeeks: '12 - 18 weeks',
  },
  {
    title: 'QA Automation Engineer',
    desc: 'Validates product quality with automated E2E browser suites, API tests, and CI checks.',
    coreSkills: ['End-to-End Testing', 'API Testing', 'Test Strategy & QA', 'CI/CD', 'SQL'],
    avgWeeks: '12 - 16 weeks',
  },
];

export default function HelpCenterPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('faqs'); // 'faqs' | 'guide' | 'careers' | 'ask'
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const categories = ['All', 'Getting Started', 'Readiness Scoring', 'Quizzes & Evidence', 'Weekly Planner', 'Roadmaps', 'Troubleshooting'];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const query = search.toLowerCase().trim();
    const matchesSearch = !query || faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactMessage.trim()) return;
    setContactSent(true);
    setContactMessage('');
  };

  return (
    <div className="stack">
      <div className="page-head row-between">
        <div>
          <h1>Help & Resource Center</h1>
          <p>Guides, scoring explanations, career roadmaps, and frequently asked questions.</p>
        </div>
        <div className="row">
          <Link to="/about" className="btn btn-ghost btn-sm">
            About Us & Tutorial
          </Link>
          <Link to="/dashboard" className="btn btn-ghost btn-sm">
            ← Back to Dashboard
          </Link>
          <Link to="/planner" className="btn btn-primary btn-sm">
            Open Weekly Planner
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="row" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem', gap: '0.5rem' }}>
        {[
          { id: 'faqs', label: 'Knowledge Base & FAQs' },
          { id: 'guide', label: 'Interactive Walkthrough' },
          { id: 'careers', label: 'Career Tracks' },
          { id: 'ask', label: 'Ask a Question' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`btn btn-sm ${activeTab === tab.id ? 'btn-primary' : 'btn-ghost'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: FAQS & SEARCH */}
      {activeTab === 'faqs' && (
        <div className="stack">
          <div className="card">
            <div className="field" style={{ marginBottom: '1rem' }}>
              <label htmlFor="help-search">Search topics or keywords</label>
              <input
                id="help-search"
                type="search"
                className="input"
                placeholder="e.g. readiness score, quizzes, weekly study goal, offline..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="row" style={{ gap: '0.4rem', flexWrap: 'wrap' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`badge ${selectedCategory === cat ? 'badge-imp-2' : ''}`}
                  style={{
                    cursor: 'pointer',
                    background: selectedCategory === cat ? 'rgba(124, 92, 255, 0.4)' : undefined,
                    border: '1px solid var(--border)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="card">
            <h2>Frequently Asked Questions ({filteredFaqs.length})</h2>
            {filteredFaqs.length === 0 ? (
              <p className="muted small" style={{ marginTop: '1rem' }}>
                No questions found matching "{search}". Try searching for terms like "score", "planner", or "roadmap".
              </p>
            ) : (
              <div className="stack" style={{ marginTop: '1rem' }}>
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      style={{
                        border: '1px solid var(--border)',
                        borderRadius: '12px',
                        padding: '1rem',
                        background: 'rgba(0,0,0,0.15)',
                      }}
                    >
                      <button
                        onClick={() => toggleFaq(idx)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          background: 'none',
                          border: 'none',
                          color: 'var(--text)',
                          font: 'inherit',
                          fontWeight: '700',
                          textAlign: 'left',
                          cursor: 'pointer',
                          padding: 0,
                        }}
                      >
                        <span>
                          <span className="badge" style={{ marginRight: '0.6rem', fontSize: '0.72rem' }}>
                            {faq.category}
                          </span>
                          {faq.question}
                        </span>
                        <span style={{ fontSize: '1.2rem', color: 'var(--primary-2)' }}>
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div style={{ marginTop: '0.75rem', color: 'var(--muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: STEP-BY-STEP WALKTHROUGH */}
      {activeTab === 'guide' && (
        <div className="stack">
          <div className="card">
            <h2>How the Skill-Gap Platform Works</h2>
            <p className="muted">Follow these four steps to assess your baseline and accelerate your IT career transition.</p>

            <div className="grid grid-2" style={{ marginTop: '1.5rem', gap: '1.25rem' }}>
              <div className="card" style={{ background: 'rgba(0,0,0,0.25)' }}>
                <div className="row" style={{ marginBottom: '0.5rem' }}>
                  <span className="phase-num">1</span>
                  <h3>Choose Target Career</h3>
                </div>
                <p className="muted small">
                  Select your desired IT role from our curated list of high-demand industry specializations. Each career specifies required skill levels and importance weights.
                </p>
                <Link to="/careers" className="btn btn-ghost btn-sm" style={{ marginTop: '0.5rem' }}>
                  Select Career →
                </Link>
              </div>

              <div className="card" style={{ background: 'rgba(0,0,0,0.25)' }}>
                <div className="row" style={{ marginBottom: '0.5rem' }}>
                  <span className="phase-num">2</span>
                  <h3>Rate Skills & Quiz Evidence</h3>
                </div>
                <p className="muted small">
                  Rate your current proficiency across the career's requirements. Test your knowledge with interactive skill quizzes to generate verifiable evidence ratings.
                </p>
                <Link to="/assessment" className="btn btn-ghost btn-sm" style={{ marginTop: '0.5rem' }}>
                  Rate Skills →
                </Link>
              </div>

              <div className="card" style={{ background: 'rgba(0,0,0,0.25)' }}>
                <div className="row" style={{ marginBottom: '0.5rem' }}>
                  <span className="phase-num">3</span>
                  <h3>Analyze Gaps & Generate Roadmap</h3>
                </div>
                <p className="muted small">
                  The analytical engine calculates your Readiness Score (0-100%) and categorizes skills into met, gap, or missing. Generate a structured multi-phase learning roadmap.
                </p>
                <Link to="/analysis" className="btn btn-ghost btn-sm" style={{ marginTop: '0.5rem' }}>
                  View Analysis →
                </Link>
              </div>

              <div className="card" style={{ background: 'rgba(0,0,0,0.25)' }}>
                <div className="row" style={{ marginBottom: '0.5rem' }}>
                  <span className="phase-num">4</span>
                  <h3>Weekly Study Planner</h3>
                </div>
                <p className="muted small">
                  Turn long-term roadmaps into daily bite-sized study blocks. Use the one-click auto-planner to distribute practice sessions across your week and maintain your learning streak.
                </p>
                <Link to="/planner" className="btn btn-ghost btn-sm" style={{ marginTop: '0.5rem' }}>
                  Open Planner →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CAREERS GUIDE */}
      {activeTab === 'careers' && (
        <div className="stack">
          <div className="card">
            <h2>Supported IT Career Tracks</h2>
            <p className="muted">Explore standard career expectations, core skill requirements, and estimated completion timelines.</p>

            <div className="grid grid-3" style={{ marginTop: '1.25rem' }}>
              {CAREERS.map((c) => (
                <div key={c.title} className="card" style={{ background: 'rgba(0,0,0,0.2)' }}>
                  <h3>{c.title}</h3>
                  <p className="small muted" style={{ minHeight: '48px' }}>{c.desc}</p>
                  <div style={{ margin: '0.75rem 0' }}>
                    <strong className="small">Core Skills:</strong>
                    <div className="row" style={{ gap: '0.3rem', marginTop: '0.35rem' }}>
                      {c.coreSkills.map((sk) => (
                        <span key={sk} className="badge small">{sk}</span>
                      ))}
                    </div>
                  </div>
                  <p className="small muted" style={{ marginTop: '0.5rem' }}>
                    ⏱ Typical Roadmap: <strong>{c.avgWeeks}</strong>
                  </p>
                  <Link to="/careers" className="btn btn-ghost btn-sm btn-block" style={{ marginTop: '0.75rem' }}>
                    Choose This Track
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ASK / FEEDBACK */}
      {activeTab === 'ask' && (
        <div className="stack">
          <div className="card" style={{ maxWidth: '640px' }}>
            <h2>Need help or have suggestions?</h2>
            <p className="muted">Submit your query or feedback. We are here to support your learning journey.</p>

            {contactSent ? (
              <div className="form-success" style={{ marginTop: '1rem' }}>
                Thank you! Your message has been received. Check the Knowledge Base tab for instant answers to common questions.
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ display: 'block', marginTop: '0.75rem' }}
                  onClick={() => setContactSent(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} style={{ marginTop: '1rem' }}>
                <div className="field">
                  <label htmlFor="topic-select">Subject</label>
                  <select id="topic-select" className="input">
                    <option>Weekly Planner question</option>
                    <option>Readiness Score calculation</option>
                    <option>Skill Quiz question</option>
                    <option>Career recommendation</option>
                    <option>Other / Feedback</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="contact-msg">Your question or issue</label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    className="input"
                    placeholder="Describe what you need help with..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  Submit Question
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
