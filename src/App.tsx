import './App.css';
import { TrajectoryField } from './components/TrajectoryField';

const LINKEDIN_URL = 'https://www.linkedin.com/in/miles-okamoto/';

function App() {
  return (
    <div className="landing">
      <TrajectoryField />
      <main className="landing-main">
        <h1 className="landing-title">Miles Okamoto</h1>
        <div className="landing-rule" aria-hidden="true" />
        <div className="landing-lower">
          <p className="landing-copy">
            This site is a work in progress. While I build out what comes next,
            the best place to reach me is LinkedIn.
          </p>
          <a
            className="landing-cta"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Connect on LinkedIn</span>
            <svg
              className="landing-cta-arrow"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5.5 14.5L14.5 5.5M14.5 5.5H7.25M14.5 5.5V12.75"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </main>
    </div>
  );
}

export default App;
