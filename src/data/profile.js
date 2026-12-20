// Personal details shown across the site (hero, about, résumé, footer).
// Source: Raju M's résumé.

export const person = {
  name: 'RAJU M',
  firstName: 'RAJU',
  lastName: 'M',
  initials: 'RM',
  titles: ['Software Quality Analyst', 'Manual Testing Specialist', 'Web Automation Engineer'],

  // Shown on the résumé card in the hero and the résumé preview.
  headline: 'Software Quality Analyst & Web Automation Engineer',
  resumeHeadline: 'Software Quality Analyst & Web Automation Engineer',

  // Optional, e.g. 'Open to full-time roles & freelance'. Hidden when empty.
  availability: 'Open to Relocate',
}

export const contact = {
  email: 'rajutamilarasan1@gmail.com',
  phone: '+91 9629113839',
  phoneHref: 'tel:+919629113839',
}

export const hero = {
  // Wrap a word in *asterisks* to highlight it in blue.
  intro:
    'I ensure *reliable* software releases across web, Android, and iOS — through structured manual testing, Playwright automation, and REST API validation.',
  ringText: 'Software Quality Analyst • Web Automation • ',
}

export const about = {
  // Professional summary from the résumé.
  summary:
    'Detail-oriented Software Quality Analyst with nearly 2 years of professional experience at Woyage.ai Inc., specializing in manual testing, web automation using Playwright with Python, API testing, and defect management. Experienced in end-to-end quality validation of web, Android, and iOS applications, covering functional, UI, regression, black-box, and white-box testing.',
  paragraphs: [
    'Proficient in REST API validation using Postman, backend data verification with MongoDB, and web and mobile payment workflow testing with Stripe and Android/iOS In-App Purchases. Strong understanding of Agile Scrum methodologies, collaborating closely with developers, product managers, and cross-functional teams to ensure application quality and reliable production releases.',
  ],
}
