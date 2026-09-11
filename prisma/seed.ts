import { prisma } from "../lib/prisma"

const dummyProjects = [
  {
    title: "Campus Event Finder",
    description:
      "A web app that aggregates campus events into one searchable calendar, with reminders and RSVP tracking for students.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    imageUrl: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=800&q=80",
    demoUrl: "https://example.com/campus-events",
    repoUrl: "https://github.com/example/campus-events",
    featured: true,
    order: 0,
  },
  {
    title: "Realtime Chat App",
    description:
      "A minimal chat application with rooms, typing indicators, and message persistence built for a networking course project.",
    techStack: ["React", "Socket.IO", "Node.js", "MongoDB"],
    imageUrl: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&q=80",
    demoUrl: "https://example.com/chat-app",
    repoUrl: "https://github.com/example/chat-app",
    featured: true,
    order: 1,
  },
  {
    title: "IoT Room Monitor",
    description:
      "ESP32-based sensor node that streams temperature, humidity, and motion data to a dashboard with alert thresholds.",
    techStack: ["ESP32", "MQTT", "Python", "Grafana"],
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    repoUrl: "https://github.com/example/iot-room-monitor",
    featured: false,
    order: 2,
  },
  {
    title: "Expense Tracker CLI",
    description:
      "A command-line tool for logging daily expenses and generating monthly spending reports as CSV and charts.",
    techStack: ["Go", "SQLite"],
    imageUrl: null,
    repoUrl: "https://github.com/example/expense-cli",
    featured: false,
    order: 3,
  },
  {
    title: "E-Commerce UI Kit",
    description:
      "A reusable component library for e-commerce storefronts, including product cards, cart drawer, and checkout flow.",
    techStack: ["React", "Tailwind CSS", "Storybook"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    demoUrl: "https://example.com/ecommerce-ui-kit",
    repoUrl: "https://github.com/example/ecommerce-ui-kit",
    featured: false,
    order: 4,
  },
  {
    title: "Machine Learning Study Notes",
    description:
      "A static site of annotated notebooks covering supervised learning fundamentals, built while studying for a data mining course.",
    techStack: ["Python", "Jupyter", "scikit-learn"],
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    demoUrl: "https://example.com/ml-notes",
    repoUrl: null,
    featured: false,
    order: 5,
  },
]

const dummyAchievements = [
  {
    title: "1st Place, National Web Development Hackathon",
    issuer: "Kemendikbudristek",
    date: new Date("2025-08-15"),
    description:
      "Led a team of three to build a disaster-reporting platform in 36 hours, winning first place among 80 teams.",
    imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80",
    category: "Competition",
    order: 0,
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: new Date("2025-05-02"),
    description: "Foundational certification covering AWS cloud concepts, security, and pricing.",
    imageUrl: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?w=400&q=80",
    category: "Certification",
    order: 1,
  },
  {
    title: "Dicoding: Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    date: new Date("2024-11-20"),
    description: "Completed with distinction, covering HTML, CSS, and JavaScript fundamentals.",
    imageUrl: null,
    category: "Certification",
    order: 2,
  },
  {
    title: "Best Final Project Award",
    issuer: "Faculty of Computer Science",
    date: new Date("2025-01-10"),
    description:
      "Recognized for the capstone project on campus event aggregation, evaluated by a panel of five lecturers.",
    imageUrl: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=400&q=80",
    category: "Academic",
    order: 3,
  },
  {
    title: "Speaker, Campus Tech Talk: Modern Frontend",
    issuer: "Student IT Association",
    date: new Date("2024-09-05"),
    description: "Gave a 30-minute talk on component-driven development to 100+ attendees.",
    imageUrl: null,
    category: "Community",
    order: 4,
  },
  {
    title: "Google Cloud Study Jam Completion",
    issuer: "Google Developer Groups",
    date: new Date("2024-07-18"),
    description: null,
    imageUrl: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&q=80",
    category: "Certification",
    order: 5,
  },
]

async function main() {
  const existing = await prisma.profile.findFirst()
  if (!existing) {
    await prisma.profile.create({
      data: {
        name: "Your Name",
        role: "IT Student",
        bio: "Welcome to my portfolio. This bio is a placeholder until it's edited from the admin dashboard.",
        email: "you@example.com",
      },
    })
    console.log("Seeded default Profile row.")
  } else {
    console.log("Profile already exists, skipping.")
  }

  const projectCount = await prisma.project.count()
  if (projectCount === 0) {
    await prisma.project.createMany({ data: dummyProjects })
    console.log(`Seeded ${dummyProjects.length} dummy Project rows.`)
  } else {
    console.log("Projects already exist, skipping.")
  }

  const achievementCount = await prisma.achievement.count()
  if (achievementCount === 0) {
    await prisma.achievement.createMany({ data: dummyAchievements })
    console.log(`Seeded ${dummyAchievements.length} dummy Achievement rows.`)
  } else {
    console.log("Achievements already exist, skipping.")
  }
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
