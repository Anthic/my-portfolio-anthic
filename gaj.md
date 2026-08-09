// {
    //   "id": 3,
    //   "slug": "greenfields-hairapetyan",
    //   "thumbnail": "/projects/greenfields-hairapetyan.png",
    //   "title": "Greenfields (Hairapetyan)",
    //   "category": "E-Commerce & Delivery Platform",
    //   "tagline": "Dispensary e-commerce, delivery, loyalty & membership platform",
    //   "links": {
    //     "live": "http://72.60.114.26:4010/",
    //     "github": { "frontend": null, "backend": null, "agent": null }
    //   },
    //   "role": "Full Stack Developer",
    //   "overview": "Hairapetyan is a full-stack, enterprise-grade e-commerce and delivery platform built for the dispensary/cannabis retail industry, combining product management, secure ordering, real-time delivery tracking, loyalty rewards, and membership management.",
    //   "challenge": "Build a scalable e-commerce platform for cannabis retail with real-time delivery tracking, customer retention systems, secure payments, and a maintainable, future-proof architecture.",
    //   "responsibilities": [
    //     "Developing responsive UIs with Next.js",
    //     "Building RESTful APIs with Express.js",
    //     "Designing scalable database models with Prisma",
    //     "Implementing authentication and authorization",
    //     "Integrating Stripe and PayPal",
    //     "Developing loyalty and membership features",
    //     "Implementing real-time order tracking and notifications",
    //     "Optimizing performance and architecture"
    //   ],
    //   "architectureApps": {
    //     "backendAPI": {
    //       "description": "Central business layer for auth, inventory, orders, payments, loyalty, and real-time comms.",
    //       "tech": [
    //         "Node.js",
    //         "Express.js",
    //         "TypeScript",
    //         "Prisma ORM",
    //         "PostgreSQL",
    //         "Socket.io",
    //         "Firebase Admin"
    //       ]
    //     },
    //     "customerStorefront": {
    //       "description": "Public shopping experience: product discovery, accounts, checkout.",
    //       "tech": [
    //         "Next.js 16",
    //         "React 19",
    //         "TypeScript",
    //         "Tailwind CSS",
    //         "GSAP",
    //         "Lenis Smooth Scroll"
    //       ]
    //     },
    //     "userDashboard": {
    //       "description": "Post-purchase management: orders, memberships, rewards, invoices.",
    //       "tech": [
    //         "Next.js 15",
    //         "Redux Toolkit",
    //         "Redux Persist",
    //         "React Hook Form",
    //         "Zod",
    //         "Google Maps"
    //       ]
    //     }
    //   },
    //   "techStack": {
    //     "frontend": [
    //       "Next.js 15 & 16",
    //       "React 19",
    //       "TypeScript",
    //       "Tailwind CSS",
    //       "GSAP",
    //       "Framer Motion",
    //       "Lenis",
    //       "Redux Toolkit",
    //       "React Context"
    //     ],
    //     "backend": ["Node.js", "Express.js", "TypeScript", "Socket.io"],
    //     "database": ["PostgreSQL", "Prisma ORM"],
    //     "auth": ["JWT", "NextAuth", "bcrypt"],
    //     "integrations": [
    //       "Stripe",
    //       "PayPal",
    //       "Firebase Cloud Messaging",
    //       "AWS S3",
    //       "SendGrid",
    //       "Nodemailer"
    //     ],
    //     "validation": ["React Hook Form", "Zod"]
    //   },
    //   "keyFeatures": [
    //     {
    //       "name": "Advanced Product Catalog",
    //       "description": "Flavor variations, THC%, CBD%, strain classification (Sativa/Indica/Hybrid), categories, inventory, pricing variations."
    //     },
    //     {
    //       "name": "Real-Time Delivery Management",
    //       "description": "Driver assignment, route management, delivery milestones (Pending → Picked Up → In Transit → Delivered) via Socket.io + FCM."
    //     },
    //     {
    //       "name": "Loyalty & Membership System",
    //       "description": "Reward points from purchases/referrals/birthdays; membership tiers: Basic, Gold, Platinum, VIP."
    //     },
    //     {
    //       "name": "Secure Payment Processing",
    //       "description": "Stripe & PayPal for checkout, verification, invoicing, refunds, subscriptions."
    //     },
    //     {
    //       "name": "Order Management",
    //       "description": "Live tracking, order history, PDF invoice downloads, payment status."
    //     },
    //     {
    //       "name": "Interactive Reviews",
    //       "description": "Write, rate, like/dislike product reviews."
    //     }
    //   ],
    //   "challengesAndSolutions": [
    //     {
    //       "problem": "Complex cannabis product metadata",
    //       "solution": "Highly normalized PostgreSQL schema via Prisma supporting variants, flavors, THC/CBD, strain classification."
    //     },
    //     {
    //       "problem": "Real-time delivery tracking expectations",
    //       "solution": "Socket.io for instant updates + Firebase Cloud Messaging for push notifications."
    //     },
    //     {
    //       "problem": "Customer retention beyond simple discounts",
    //       "solution": "Loyalty ecosystem: reward points, referrals, birthday bonuses, tiered memberships."
    //     },
    //     {
    //       "problem": "Maintainability at scale",
    //       "solution": "Separated into three specialized apps: Backend API, Customer Storefront, User Dashboard."
    //     }
    //   ],
    //   "security": [
    //     "JWT Authentication",
    //     "NextAuth session management",
    //     "bcrypt password hashing",
    //     "Protected API routes",
    //     "Secure payment processing",
    //     "Role-based authorization",
    //     "Zod input validation",
    //     "Secure AWS S3 uploads",
    //     "Environment-based secret management"
    //   ],
    //   "performanceOptimizations": [
    //     "Server-side rendering",
    //     "Route-based code splitting",
    //     "Lazy-loaded components",
    //     "Optimized API communication",
    //     "Redux state optimization",
    //     "Lenis smooth scrolling",
    //     "GSAP animations",
    //     "Efficient Prisma queries",
    //     "Optimized image/asset loading"
    //   ],
    //   "outcome": "A complete digital commerce ecosystem for the dispensary industry combining a high-performance storefront, scalable backend, and feature-rich dashboard with excellent scalability and maintainability."
    // },