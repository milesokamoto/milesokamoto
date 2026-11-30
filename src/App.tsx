import './App.css';
import { TrajectoryField } from './components/TrajectoryField';
import { Landmarks } from './components/Landmarks';

const LINKEDIN_URL = 'https://www.linkedin.com/in/miles-okamoto/';
const EMAIL_ADDRESS = 'miles@milesokamoto.com';

interface RoleEntry {
  title: string;
  period: string;
}

interface ExperienceGroup {
  organization: string;
  location: string;
  roles: RoleEntry[];
}

interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
}

const EXPERIENCE: ExperienceGroup[] = [
  {
    organization: 'Philadelphia Phillies',
    location: 'Philadelphia, PA',
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'Nov 2026–Present',
      },
      {
        title: 'Software Engineer II, Applied Biomechanics',
        period: 'Nov 2023–Nov 2026',
      },
      {
        title: 'Biomechanics Analyst, Integrative Baseball Performance',
        period: 'Jul 2022–Oct 2023',
      },
      {
        title: 'Quantitative Analyst Associate, Integrative Baseball Performance',
        period: 'Mar 2021–Jun 2022',
      },
    ],
  },
  {
    organization: 'The University of Texas at Austin',
    location: 'Austin, TX',
    roles: [
      {
        title: 'Student Manager, Texas Baseball Video and Data',
        period: 'Jan 2019–Jun 2022',
      },
    ],
  },
];

const EDUCATION: EducationEntry[] = [
  {
    degree: 'M.S.E. in Biomedical Engineering',
    institution: 'Cockrell School of Engineering, The University of Texas at Austin',
    period: '2020–2022',
  },
  {
    degree: 'B.S. in Biomedical Engineering',
    institution: 'Cockrell School of Engineering, The University of Texas at Austin',
    period: '2017–2021',
  },
];

function App() {
  return (
    <div className="sheet">
      <TrajectoryField />
      <main className="sheet-inner">
        <header className="masthead">
          <h1 className="masthead-title">Miles Okamoto</h1>
          <p className="masthead-bio">
            Senior Software Engineer · Philadelphia Phillies · Philadelphia, PA
          </p>
          <nav className="contact-nav" aria-label="Contact">
            <a
              className="contact-link"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="contact-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
            </a>
            <a className="contact-link" href={`mailto:${EMAIL_ADDRESS}`}>
              <svg
                className="contact-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>{EMAIL_ADDRESS}</span>
            </a>
          </nav>
        </header>

        <section className="section-block" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="section-heading">
            Experience
          </h2>
          <div className="org-list">
            {EXPERIENCE.map((group) => (
              <div key={group.organization} className="org-group">
                <div className="org-header">
                  <div className="org-name">{group.organization}</div>
                  <div className="org-location">{group.location}</div>
                </div>
                <Landmarks city={group.organization === 'Philadelphia Phillies' ? 'philadelphia' : 'austin'} />
                <ul className="role-list">
                  {group.roles.map((role) => (
                    <li key={role.title} className="role-item">
                      <span className="role-title">{role.title}</span>
                      <span className="entry-period">{role.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section-block" aria-labelledby="education-heading">
          <h2 id="education-heading" className="section-heading">
            Education
          </h2>
          <ul className="entry-list">
            {EDUCATION.map((item) => (
              <li key={item.degree} className="entry-item">
                <div>
                  <div className="entry-primary">{item.degree}</div>
                  <div className="entry-secondary">{item.institution}</div>
                </div>
                <div className="entry-period">{item.period}</div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
