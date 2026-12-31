export interface ExploreCourseItem {
  heading: string
  description: string
  level: string
  lessionNumber: number
}

export interface ExploreTab {
  tag: string
  courses: ExploreCourseItem[]
}

export const HomePageExplore: ExploreTab[] = [
  {
    tag: "Free",
    courses: [
      {
        heading: "Learn HTML",
        description:
          "This course covers the basic concepts of HTML including creating and structuring web pages, adding text, links, images, and more.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "Learn CSS",
        description:
          "This course explores advanced topics in HTML5 and CSS3, including animations, transitions, and layout techniques.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "Responsive Web design",
        description:
          "This course teaches responsive web design techniques, allowing web pages to adapt to different devices and screen sizes.",
        level: "Beginner",
        lessionNumber: 6,
      },
    ],
  },
  {
    tag: "New to coding",
    courses: [
      {
        heading: "HTML",
        description:
          "Master semantic markup, accessibility fundamentals, and modern document structure from the ground up.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "CSS",
        description:
          "Build modern responsive layouts with Flexbox, CSS Grid, custom properties, and smooth transitions.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "Responsive Design",
        description:
          "Design mobile-first interfaces that scale gracefully across phones, tablets, and desktop screens.",
        level: "Beginner",
        lessionNumber: 6,
      },
    ],
  },
  {
    tag: "Most popular",
    courses: [
      {
        heading: "Java",
        description:
          "Learn object-oriented programming, data structures, and backend engineering patterns using modern Java.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "Python",
        description:
          "Write clean Python code for automation, APIs, data analysis, and AI-powered applications.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "SCSS",
        description:
          "Scale stylesheets cleanly using variables, mixins, partials, and modular CSS architecture.",
        level: "Beginner",
        lessionNumber: 6,
      },
    ],
  },
  {
    tag: "Skills paths",
    courses: [
      {
        heading: "Flask",
        description:
          "Build lightweight REST APIs and microservices in Python with Flask and SQLAlchemy.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "Django",
        description:
          "Ship full-featured web backends rapidly using Django ORM, authentication, and admin tooling.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "FastAPI",
        description:
          "Create high-performance, type-safe async Python APIs with automatic OpenAPI documentation.",
        level: "Beginner",
        lessionNumber: 6,
      },
    ],
  },
  {
    tag: "Career paths",
    courses: [
      {
        heading: "Next.js",
        description:
          "Build production full-stack React applications with App Router, Server Components, and TypeScript.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "Nuxt.js",
        description:
          "Architect fast server-rendered Vue applications with file-based routing and hybrid rendering.",
        level: "Beginner",
        lessionNumber: 6,
      },
      {
        heading: "TypeScript",
        description:
          "Level up JavaScript codebases with strict type safety, generics, and end-to-end API contracts.",
        level: "Beginner",
        lessionNumber: 6,
      },
    ],
  },
]
