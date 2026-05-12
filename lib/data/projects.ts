import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "nexus-dashboard",
    title: "Nexus Analytics Dashboard",
    description:
      "A real-time analytics platform with interactive charts, user segmentation, and AI-powered insights for SaaS businesses.",
    longDescription:
      "Nexus is a comprehensive analytics dashboard built for modern SaaS companies. It provides real-time data visualization, user behavior tracking, funnel analysis, and AI-generated insights. The platform handles millions of events per day with sub-second query performance thanks to ClickHouse and Redis caching layers.",
    image: "https://cdn.dribbble.com/userupload/43387713/file/original-6af3358e1ae38eab78e7853ab5e95798.png",
    tags: ["Next.js", "TypeScript", "ClickHouse", "Redis", "Tailwind CSS", "Recharts"],
    category: "fullstack",
    liveUrl: "https://nexus-demo.vercel.app",
    githubUrl: "https://github.com/alexdev/nexus-dashboard",
    featured: true,
    year: 2024,
    highlights: [
      "Real-time event streaming with WebSockets",
      "AI-powered anomaly detection and insights",
      "Custom chart builder with 15+ visualization types",
      "Multi-tenant architecture with row-level security",
    ],
  },
  {
    slug: "aurora-ecommerce",
    title: "Aurora E-Commerce Platform",
    description:
      "A headless e-commerce solution with a blazing-fast storefront, inventory management, and Stripe-powered checkout.",
    longDescription:
      "Aurora is a full-featured headless e-commerce platform built with Next.js and a custom GraphQL API. It features a product catalog with advanced filtering, a cart system with persistent state, Stripe integration for payments, and a comprehensive admin dashboard for inventory and order management.",
    image: "https://pixel77.com/wp-content/uploads/2024/06/ecommerce-website-designs-1-1024x768.webp",
    tags: ["Next.js", "GraphQL", "Stripe", "PostgreSQL", "Prisma", "Vercel"],
    category: "fullstack",
    liveUrl: "https://aurora-store.vercel.app",
    githubUrl: "https://github.com/alexdev/aurora-ecommerce",
    featured: true,
    year: 2024,
    highlights: [
      "Headless architecture with custom GraphQL API",
      "Stripe Checkout with webhooks for order fulfillment",
      "Advanced product filtering and search with Algolia",
      "Admin dashboard with inventory and analytics",
    ],
  },
  {
    slug: "orbit-chat",
    title: "Orbit Chat Application",
    description:
      "A real-time messaging app with end-to-end encryption, channels, direct messages, and file sharing.",
    longDescription:
      "Orbit is a Slack-inspired team communication platform built with Socket.io for real-time messaging. It supports workspace creation, public and private channels, direct messages, file uploads to S3, message threading, emoji reactions, and end-to-end encryption for DMs.",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a203db176216013.69d593fc76772.png",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "AWS S3", "Redis"],
    category: "fullstack",
    liveUrl: "https://orbit-chat.vercel.app",
    githubUrl: "https://github.com/alexdev/orbit-chat",
    featured: true,
    year: 2023,
    highlights: [
      "Real-time messaging with Socket.io and Redis pub/sub",
      "End-to-end encryption for direct messages",
      "File sharing with AWS S3 and CDN delivery",
      "Message search with full-text indexing",
    ],
  },
  {
    slug: "lumina-ui",
    title: "Lumina UI Component Library",
    description:
      "An open-source React component library with 50+ accessible, customizable components and a Figma design system.",
    longDescription:
      "Lumina is a production-ready React component library built with TypeScript, Radix UI primitives, and Tailwind CSS. It includes 50+ components, comprehensive documentation with live examples, a Figma design system, and full WCAG 2.1 AA accessibility compliance.",
    image: "https://www.datocms-assets.com/22695/1751314585-1664023742-component-library-vs-ds-image-4-component-libraries-contain-ui-elements-freepik.webp",
    tags: ["React", "TypeScript", "Radix UI", "Tailwind CSS", "Storybook", "Figma"],
    category: "frontend",
    liveUrl: "https://lumina-ui.dev",
    githubUrl: "https://github.com/alexdev/lumina-ui",
    featured: true,
    year: 2023,
    highlights: [
      "50+ accessible components built on Radix UI",
      "Full TypeScript support with comprehensive types",
      "Storybook documentation with interactive examples",
      "WCAG 2.1 AA accessibility compliance",
    ],
  },
  {
    slug: "pulse-fitness",
    title: "Pulse Fitness Tracker",
    description:
      "A mobile-first fitness tracking app with workout logging, progress charts, and AI-generated training plans.",
    longDescription:
      "Pulse is a comprehensive fitness tracking application built with React Native and Expo. Users can log workouts, track body measurements, view progress charts, and receive AI-generated personalized training plans. The app syncs with Apple Health and Google Fit.",
    image: "https://images.ctfassets.net/lzny33ho1g45/3L77mMruOrEOWxyDmcKkEp/2e1d7aff0d998602ddaa18fad2bb75fb/image2.jpg",
    tags: ["React Native", "Expo", "TypeScript", "Supabase", "OpenAI", "Reanimated"],
    category: "mobile",
    liveUrl: "https://pulse-fitness.app",
    githubUrl: "https://github.com/alexdev/pulse-fitness",
    featured: false,
    year: 2023,
    highlights: [
      "AI-generated personalized training plans",
      "Integration with Apple Health and Google Fit",
      "Animated progress charts with Reanimated",
      "Offline-first with background sync",
    ],
  },
  {
    slug: "forge-api",
    title: "Forge REST API Framework",
    description:
      "A lightweight, high-performance Node.js API framework with built-in auth, rate limiting, and OpenAPI generation.",
    longDescription:
      "Forge is a developer-friendly Node.js framework for building REST APIs. It provides built-in JWT authentication, role-based access control, rate limiting, request validation with Zod, automatic OpenAPI 3.0 documentation generation, and a CLI for scaffolding new projects.",
    image: "https://cms-cdn.katalon.com/Feature_Img_627d31caa7.png",
    tags: ["Node.js", "TypeScript", "Fastify", "Zod", "OpenAPI", "JWT"],
    category: "backend",
    liveUrl: "https://forge-api.dev",
    githubUrl: "https://github.com/alexdev/forge-api",
    featured: false,
    year: 2022,
    highlights: [
      "Automatic OpenAPI 3.0 documentation generation",
      "Built-in JWT auth with refresh token rotation",
      "Request/response validation with Zod schemas",
      "CLI for project scaffolding and code generation",
    ],
  },
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
export const getProjectsByCategory = (category: string) =>
  category === "all" ? projects : projects.filter((p) => p.category === category);
