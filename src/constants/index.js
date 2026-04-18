export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Projects',
    href: '#projects',
  },
  {
    id: 4,
    name: 'Work',
    href: '#work',
  },
  {
    id: 5,
    name: 'Contact',
    href: '#contact',
  },
];

export const clientReviews = [
  {
    id: 1,
    name: 'Emily Johnson',
    position: 'Marketing Director at GreenLeaf',
    img: 'assets/review1.png',
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
  },
  {
    id: 2,
    name: 'Mark Rogers',
    position: 'Founder of TechGear Shop',
    img: 'assets/review2.png',
    review:
      "Adrian's expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He's a true professional! Fantastic work.",
  },
  {
    id: 3,
    name: 'John Dohsas',
    position: 'Project Manager at UrbanTech ',
    img: 'assets/review3.png',
    review:
      "I can't say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
  },
  {
    id: 4,
    name: 'Ether Smith',
    position: 'CEO of BrightStar Enterprises',
    img: 'assets/review4.png',
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.",
  },
];

export const myProjects = [
  {
    title: 'QA Quest - Software Testing Quiz Game',
    tagline: 'Your Software Testing Adventure',
    desc:
      'A mobile quiz game built specifically for QA engineers and software testers to sharpen their skills and prepare for interviews. Featuring 10,000+ questions across 30+ categories — ISTQB, Selenium, Cypress, Playwright, API Testing, SQL, Java, Python, Docker, Kubernetes, AWS, CI/CD and more.',
    subdesc:
      'Four game modes (Quick Play, Career, Interview Trial, Study Camp), an achievements system with unlockable trophies, and daily streak tracking to keep you consistent. Native iOS and Android, designed and shipped end-to-end.',
    screenshot: '/assets/qa-quest/hero-screen.png',
    logo: '/assets/qa-quest/logo.png',
    logoStyle: {
      backgroundColor: '#FFD60A',
      border: '0.2px solid #E8B600',
      boxShadow: '0px 0px 60px 0px rgba(255, 214, 10, 0.35)',
    },
    appStore: 'https://apps.apple.com/us/app/qa-quest-software-test-quiz/id6760194931',
    playStore: 'https://play.google.com/store/apps/details?id=com.whowantstobeaqa.game',
    tags: [
      {
        id: 1,
        name: 'Swift',
        path: '/assets/qa-quest/swift.svg',
      },
      {
        id: 2,
        name: 'Kotlin',
        path: '/assets/qa-quest/kotlin.svg',
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Canfield Scientific Inc.',
    pos: 'Software Developer in Test',
    duration: 'Dec 2022 - Present',
    title: "Conduct comprehensive manual testing and develop automation scripts for desktop software applications using Python and Pywinauto. Design and execute performance stress tests to evaluate application behavior under high load conditions, enhancing overall system robustness.",
    icon: '/assets/canfield.png',
    animation: 'victory',
  },
  {
    id: 2,
    name: 'Adams International LLC',
    pos: 'Software Developer in Test',
    duration: 'Aug 2020 - Nov 2022',
    title: "Developed and executed automation scripts using Java and Selenium WebDriver, increasing test coverage by 25%. Enhanced a test-driven development framework with JUnit and the Page Object Model, significantly reducing manual testing efforts.",
    icon: '/assets/adams.png',
    animation: 'clapping',
  },
  {
    id: 3,
    name: 'Montclair University',
    pos: 'Master\'s in Computer Science',
    duration: '2024 - 2026',
    title: "Pursuing advanced studies in software development, testing methodologies, and computer science fundamentals. Focus on enhancing technical expertise in programming languages, algorithms, and software engineering principles.",
    icon: '/assets/montclair.png',
    animation: 'salute',
  },
];
