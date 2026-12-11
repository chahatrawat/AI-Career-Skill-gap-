import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const HIGHLIGHTS = [
  {
    icon: '🎯',
    title: '12 IT Career Tracks',
    text: 'Explore structured skill blueprints across Python, Full-Stack, Frontend, Backend, Data Analytics, AI/ML, DevOps, Cybersecurity, Cloud Architecture, Mobile Apps, UI/UX, and QA Automation.',
  },
  {
    icon: '📊',
    title: 'Honest Readiness Math',
    text: 'Your 0–100% readiness score is calculated transparently from your skill ratings, required levels, and skill importance weights—never guessed by AI.',
  },
  {
    icon: '✓',
    title: '10-Question Skill Quizzes',
    text: 'Every skill across all 50 domains includes a 10-question assessment to verify your self-ratings with objective evidence.',
  },
  {
    icon: '🗺️',
    title: 'Phased Learning Roadmaps',
    text: 'Turn skill gaps into multi-phase study plans scaled to your weekly hours, paired with curated free documentation, courses, and practice links.',
  },
  {
    icon: '⚗️',
    title: 'AI Project Lab',
    text: 'Get hands-on portfolio project ideas tailored specifically to close your highest-priority gaps with concrete deliverables.',
  },
  {
    icon: '▤',
    title: 'Weekly Study Planner',
    text: 'Schedule daily sessions manually or click Auto-Plan to balance your week around your study-hour target and track streaks.',
  },
];

const TUTORIAL_STEPS = [
  {
    num: '01',
    title: 'Create an account or use the Demo profile',
    to: '/register',
    cta: 'Create account',
    summary: 'Sign up in seconds or click "Fill demo" on the Login page to explore immediately.',
    tips: [
      'Visit Profile at any time to set your weekly study hours (e.g. 5–20 hours/week) and preferred learning format (videos, docs, courses, or interactive practice).',
      'Your study hours and learning format automatically personalize roadmap pacing and resource sorting.',
    ],
  },
  {
    num: '02',
    title: 'Choose from 12 IT Career Courses',
    to: '/careers',
    cta: 'Browse courses',
    summary: 'Open Choose career to inspect required skills, target proficiency levels (1–5), and importance ratings.',
    tips: [
      'Click any of the 12 career cards to preview its complete skill requirements before committing.',
      'Click "Set as my target career" to jump directly into rating your current skills for that role.',
    ],
  },
  {
    num: '03',
    title: 'Rate your skills honestly (Levels 1–5)',
    to: '/assessment',
    cta: 'Rate my skills',
    summary: 'Score each skill from 1 (Beginner) to 5 (Expert). The gold bar marks what the career expects.',
    tips: [
      'Leave skills unrated if you have never worked with them—the analyzer will cleanly mark them as Missing.',
      'Click "Save & run analysis" when ready to compute your Readiness Score.',
    ],
  },
  {
    num: '04',
    title: 'Verify with 10-question Skill Quizzes',
    to: '/quiz',
    cta: 'Open Skill quiz',
    summary: 'Test your knowledge across 10 curated questions per skill to back up your self-ratings with evidence.',
    tips: [
      'Your quiz score estimates your level (up to Level 4 / Advanced) and compares it against your self-rating.',
      'Review explanations for every question right after submitting, and optionally sync your rating in one click.',
    ],
  },
  {
    num: '05',
    title: 'Analyze your skill gaps & priorities',
    to: '/analysis',
    cta: 'View analysis',
    summary: 'See Met, Gap, and Missing counts alongside prioritized focus areas and plain-language AI guidance.',
    tips: [
      'Every analysis you run is saved in history so you can track your Readiness Score trend over time on the Dashboard.',
      'Skills with larger gaps and higher importance (3 of 3) rank highest in your priority list.',
    ],
  },
  {
    num: '06',
    title: 'Generate your Roadmap & Portfolio Projects',
    to: '/roadmaps',
    cta: 'Open Roadmaps',
    summary: 'Build a phased roadmap with curated links, plus hands-on portfolio projects in AI Project Lab.',
    tips: [
      'Update each roadmap item between Not started, In progress, and Completed as you study.',
      'Open Project Lab to generate portfolio project briefs with clear deliverables targeting your missing skills.',
    ],
  },
  {
    num: '07',
    title: 'Stay consistent with the Weekly Planner',
    to: '/planner',
    cta: 'Open Weekly planner',
    summary: 'Convert roadmap items into daily study blocks using presets or one-click Auto-Plan.',
    tips: [
      'Use "Auto-Plan Remaining" or "Fresh Week" to spread sessions automatically across the rest of your week.',
      'Mark sessions or whole days Done to log actual minutes and grow your daily study streak.',
    ],
  },
];

const CAREER_DIRECTORY = [
  'Python Developer',
  'Full-Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'Data Analyst',
  'AI/ML Engineer',
  'DevOps Engineer',
  'Cybersecurity Analyst',
  'Cloud Architect',
  'Mobile App Developer',
  'UI/UX Engineer',
  'QA Automation Engineer',
];

export default function AboutUsPage() {
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const current = TUTORIAL_STEPS[activeStep];

  return (
    <div className="stack">
      <div className="page-head row-between">
        <div>
          <h1>About SkillGapAI</h1>
          <p>
            A transparent, skill-first career planning workspace that measures where you stand, proves what you know,
            and turns gaps into a weekly study habit.
          </p>
        </div>
        <div className="row">
          <Link to={user ? '/dashboard' : '/'} className="btn btn-ghost btn-sm">
            ← {user ? 'Back to Dashboard' : 'Back to Home'}
          </Link>
          <Link to={user ? '/careers' : '/register'} className="btn btn-primary btn-sm">
            {user ? 'Explore 12 Courses' : 'Get Started Free'}
          </Link>
        </div>
      </div>

      {/* Mission & Transparency Card */}
      <div className="card">
        <h2>Why we built AI Career Skill-Gap Analyzer</h2>
        <p className="muted">
          Breaking into or advancing within tech is overwhelming when every job post lists twenty tools without showing
          what to learn first. <strong>SkillGapAI</strong> gives students and self-taught developers an honest, structured
          way to benchmark themselves across <strong>12 IT career tracks</strong> and <strong>50 core skills</strong>.
        </p>
        <p className="muted" style={{ marginBottom: '1rem' }}>
          Instead of letting an AI invent scores or generic links, our engine keeps responsibilities clear: deterministic
          math computes every readiness percentage and timeline, curated official documentation powers every resource link,
          and AI focuses strictly on plain-language explanations, roadmap grouping, and practical project ideas.
        </p>
        <div className="row" style={{ gap: '0.45rem', flexWrap: 'wrap' }}>
          {CAREER_DIRECTORY.map((name) => (
            <span key={name} className="badge">{name}</span>
          ))}
        </div>
      </div>

      {/* Platform Highlights */}
      <div className="grid grid-3">
        {HIGHLIGHTS.map((item) => (
          <div className="card" key={item.title}>
            <div className="feature-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p className="muted small" style={{ marginBottom: 0 }}>{item.text}</p>
          </div>
        ))}
      </div>

      {/* Interactive Tutorial */}
      <div className="card">
        <div className="row-between" style={{ marginBottom: '1rem' }}>
          <div>
            <h2>How to Use SkillGapAI: Interactive Tutorial</h2>
            <p className="muted small" style={{ marginBottom: 0 }}>
              Click any step below to walk through the complete workflow from career selection to weekly execution.
            </p>
          </div>
          <span className="badge badge-imp-2">7-Step Guide</span>
        </div>

        {/* Step selector pills */}
        <div className="row" style={{ gap: '0.45rem', marginBottom: '1.25rem' }}>
          {TUTORIAL_STEPS.map((step, idx) => (
            <button
              key={step.num}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`btn btn-sm ${activeStep === idx ? 'btn-primary' : 'btn-ghost'}`}
            >
              Step {step.num}
            </button>
          ))}
        </div>

        {/* Focused Active Step Detail */}
        <div
          className="card"
          style={{
            background: 'rgba(0, 0, 0, 0.25)',
            borderColor: 'rgba(124, 92, 255, 0.45)',
            marginBottom: '1.25rem',
          }}
        >
          <div className="row-between">
            <div className="row">
              <span className="phase-num">{current.num}</span>
              <div>
                <h3 style={{ margin: 0 }}>{current.title}</h3>
                <p className="muted small" style={{ margin: '0.2rem 0 0' }}>{current.summary}</p>
              </div>
            </div>
            <Link to={user ? current.to : (current.to === '/register' ? '/register' : '/login')} className="btn btn-primary btn-sm">
              {user ? current.cta : 'Try it now'} →
            </Link>
          </div>
          <ul className="deliverables" style={{ marginTop: '0.9rem' }}>
            {current.tips.map((tip) => (
              <li key={tip} style={{ marginBottom: '0.35rem' }}>{tip}</li>
            ))}
          </ul>
          <div className="row-between" style={{ marginTop: '1rem' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
            >
              ← Previous step
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={activeStep === TUTORIAL_STEPS.length - 1}
              onClick={() => setActiveStep((s) => Math.min(TUTORIAL_STEPS.length - 1, s + 1))}
            >
              Next step →
            </button>
          </div>
        </div>

        {/* Full 7-Step Quick Overview Grid */}
        <div className="grid grid-2">
          {TUTORIAL_STEPS.map((step, idx) => (
            <div
              key={step.num}
              className="card"
              onClick={() => setActiveStep(idx)}
              style={{
                cursor: 'pointer',
                background: activeStep === idx ? 'rgba(124, 92, 255, 0.14)' : 'rgba(0, 0, 0, 0.18)',
                borderColor: activeStep === idx ? 'var(--primary)' : 'var(--border)',
              }}
            >
              <div className="row" style={{ marginBottom: '0.35rem' }}>
                <span className="step-num">STEP {step.num}</span>
                <h3 style={{ margin: 0 }}>{step.title}</h3>
              </div>
              <p className="muted small" style={{ marginBottom: 0 }}>{step.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Level Legend & Links */}
      <div className="card">
        <h2>Skill Level Scale Reference (1 to 5)</h2>
        <div className="grid grid-3" style={{ marginTop: '0.75rem' }}>
          <div className="count-box" style={{ textAlign: 'left' }}>
            <strong>1 · Beginner</strong>
            <span className="small muted">Understands core terms and follows guided examples.</span>
          </div>
          <div className="count-box" style={{ textAlign: 'left' }}>
            <strong>2 · Basic</strong>
            <span className="small muted">Writes simple scripts or components with references.</span>
          </div>
          <div className="count-box" style={{ textAlign: 'left' }}>
            <strong>3 · Intermediate</strong>
            <span className="small muted">Builds complete features and debugs independently.</span>
          </div>
          <div className="count-box" style={{ textAlign: 'left' }}>
            <strong>4 · Advanced</strong>
            <span className="small muted">Designs architecture, performance and tests cleanly.</span>
          </div>
          <div className="count-box" style={{ textAlign: 'left' }}>
            <strong>5 · Expert</strong>
            <span className="small muted">Solves deep systems issues and mentors teams.</span>
          </div>
          <div className="count-box" style={{ textAlign: 'left' }}>
            <strong>Need more answers?</strong>
            <div style={{ marginTop: '0.4rem' }}>
              <Link to="/help" className="btn btn-ghost btn-sm">Open Help Center →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
