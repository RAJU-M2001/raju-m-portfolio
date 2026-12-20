// Work history, newest first. Source: Raju M's résumé.
//
// Fields
//   company, location, role, period   Shown on each row.
//   current      true adds a "Current" tag and makes this the "Now" role
//                in the résumé section.
//   highlights   Bullet points describing the work.

export const experience = [
  {
    company: 'Woyage AI Inc',
    location: 'Coimbatore',
    role: 'Software Quality Analyst',
    period: 'Feb 2025 – Present',
    current: true,
    highlights: [
      'Perform end-to-end manual testing of web and mobile applications to validate functionality, usability, and application quality.',
      'Design, review, and execute test cases based on functional requirements and business workflows.',
      'Develop and maintain web automation scripts using Playwright with Python and the Page Object Model (POM) design pattern.',
      'Conduct functional, regression, smoke, sanity, and exploratory testing, including cross-browser validation.',
      'Perform REST API testing using Postman and validate backend data using MongoDB queries.',
      'Identify, document, track, and verify defects using Jira; maintain test cases and execution records in TestRail.',
      'Coordinate QA activities and sprint deliverables while collaborating with developers, product managers, designers, and other stakeholders.',
      'Participate in Sprint Planning, Backlog Refinement, Daily Stand-ups, Sprint Reviews, and Retrospectives; support QA knowledge sharing and test case reviews.',
    ],
  },
  {
    company: 'Computer Age Management Services (CAMS)',
    location: 'Chennai',
    role: 'Executive Operator – QC',
    period: 'Feb 2024 – Oct 2024',
    current: false,
    highlights: [
      'Worked in the RTA (Registrar and Transfer Agent) Portfolio Processing team, supporting day-to-day investor and portfolio-related operations.',
      'Supported QC and processing activities across registration, NPO, UBO, and FATCH processes.',
    ],
  },
]

/** The role marked `current`, or the most recent one. */
export const currentRole = experience.find((job) => job.current) ?? experience[0]

// Year of the earliest role, e.g. "2024".
export const careerStartYear = experience.at(-1)?.period.match(/\d{4}/)?.[0] ?? ''
