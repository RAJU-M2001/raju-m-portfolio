// Featured projects. Source: Raju M's résumé.
// Each one gets a card on the home page and its own page
// at #/work/<slug>. Order on the site follows the order of this list.
//
// Fields
//   id, slug          Unique; the slug is used in the page URL.
//   title             Full name, used on the project page.
//   shortTitle        Shorter name for the home-page card.
//   category          e.g. 'Web & Mobile QA · Automation'.
//   status            Optional label such as 'In Progress'. Hidden when empty.
//   shortDescription  One or two sentences for the card.
//   overview          Opening paragraph on the project page. Hidden when empty.
//   thumbnail         Main screenshot (path inside public/), or null for an illustration.
//   gallery           Extra screenshots for the project page: [{ src, alt }].
//   liveUrl           Public website; leave empty to hide the "Live website" buttons.
//   repositoryUrl     Public code repository, if any; adds a "View code" button.
//   role              Your role(s), listed on the project page.
//   technologies      Tools and technologies, shown as tags (with icons from src/data/tools.js).
//   responsibilities  "Role & responsibilities" list on the project page.
//   story             Extra sections on the project page: [{ heading, body }].
//   highlight         Optional key number on the card: { value, label }.
//   theme             Card colour: 'ink', 'blue' or 'rose' (see src/styles/themes.css).
//   caseStudyPending  true shows an "In progress" note on the project page.
//   featured          false hides the project from the home page (its page still works).
//   hidden            true removes the project from the site entirely.

const allProjects = [
  {
    id: 'vibelyn',
    slug: 'vibelyn',
    title: 'Vibelyn.ai',
    shortTitle: 'Vibelyn.ai',
    category: 'Web & Mobile QA · Manual Testing · Web Automation',
    status: '',
    shortDescription:
      'End-to-end manual and Playwright automation testing across web, Android, and iOS applications, including REST API, MongoDB, and payment workflow validation.',
    overview:
      'End-to-end quality validation for Vibelyn.ai at Woyage AI across web, Android, and iOS platforms — covering functional and UI testing, Playwright automation, REST API verification, MongoDB data validation, and payment workflows.',
    thumbnail: 'images/projects/vibelyn/home.jpg',
    gallery: [],
    liveUrl: '',
    repositoryUrl: '',
    role: ['Software Quality Analyst', 'Manual Testing', 'Web Automation'],
    technologies: [
      'Manual Testing',
      'Playwright (Python)',
      'Postman',
      'REST APIs',
      'MongoDB',
      'Stripe',
      'Android & iOS',
    ],
    responsibilities: [
      'Perform end-to-end UI and functional testing across web, Android, and iOS applications using manual and Playwright-based automation.',
      'Execute black-box, white-box, and regression testing to validate application quality.',
      'Perform REST API testing using Postman and validate backend user data in MongoDB.',
      'Verify web payment workflows using Stripe and mobile in-app purchases using Android and iOS sandbox environments.',
    ],
    story: [
      {
        heading: 'Scope & platforms',
        body: 'Validated end-to-end user journeys across Web, Android, and iOS applications at Woyage AI, combining manual exploratory and regression testing with Playwright-based automation.',
      },
      {
        heading: 'API, database & payments',
        body: 'Tested REST APIs with Postman, verified backend user records in MongoDB, and validated web payment flows via Stripe alongside Android and iOS sandbox In-App Purchases.',
      },
    ],
    highlight: { value: '3', label: 'platforms tested (Web, Android, iOS)' },
    theme: 'ink',
    caseStudyPending: false,
    featured: true,
    hidden: false,
  },
  {
    id: 'talent-woyage',
    slug: 'talent-woyage',
    title: 'Talent.Woyage.ai',
    shortTitle: 'Woyage.ai',
    category: 'Web QA · Playwright Automation',
    status: '',
    shortDescription:
      'End-to-end manual testing and Playwright (Python, Pytest, POM) web automation covering authentication, dashboard, resume builder, and mock interview modules.',
    overview:
      'Quality assurance and Playwright web automation for Talent.Woyage.ai at Woyage AI, validating core user workflows and maintaining test coverage and defect tracking across sprint releases.',
    thumbnail: 'images/projects/talent-woyage/home.png',
    gallery: [],
    liveUrl: '',
    repositoryUrl: '',
    role: ['Software Quality Analyst', 'Web Automation Engineer', 'API Testing'],
    technologies: [
      'Manual Testing',
      'Playwright (Python)',
      'Pytest',
      'Page Object Model (POM)',
      'Postman',
      'REST APIs',
      'TestRail',
      'Jira',
    ],
    responsibilities: [
      'Develop and maintain web automation using Playwright with Python, Pytest, and Page Object Model (POM).',
      'Automate key workflows including authentication, dashboard, resume builder, and mock interview modules.',
      'Perform manual, functional, regression, and API testing to validate application workflows.',
      'Manage test cases, defect tracking, and test execution reporting using TestRail, Jira, and supporting tools.',
    ],
    story: [
      {
        heading: 'Automation framework',
        body: 'Built and maintained a Page Object Model (POM) test automation suite in Playwright with Python and Pytest covering authentication, dashboard, resume builder, and mock interview workflows.',
      },
      {
        heading: 'Test management & delivery',
        body: 'Managed test cases, execution reporting, and defect tracking in TestRail and Jira alongside manual, functional, regression, and API testing.',
      },
    ],
    highlight: { value: '4+', label: 'core web modules automated' },
    theme: 'blue',
    caseStudyPending: false,
    featured: true,
    hidden: false,
  },
  {
    // Placeholder for projects from https://raju-m2001.github.io/raju-portfolio/.
    // Add project details and screenshots, then set `hidden: false` to publish.
    id: 'raju-portfolio',
    slug: 'raju-portfolio',
    title: 'Previous Portfolio',
    shortTitle: 'Previous Portfolio',
    category: 'Personal Portfolio Website',
    status: '',
    shortDescription: '',
    overview: '',
    thumbnail: null,
    gallery: [],
    liveUrl: 'https://raju-m2001.github.io/raju-portfolio/',
    repositoryUrl: '',
    role: [],
    technologies: [],
    responsibilities: [],
    story: [],
    highlight: null,
    theme: 'rose',
    caseStudyPending: true,
    featured: true,
    hidden: true,
  },
]

/** Every project that should appear on the site. */
export const projects = allProjects.filter((project) => !project.hidden)

/** Projects shown as cards on the home page. */
export const featuredProjects = projects.filter((project) => project.featured)

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}
