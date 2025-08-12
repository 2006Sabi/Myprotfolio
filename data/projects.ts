export interface Project {
  title: string;
  description: string;
  logo: string;
  link: string;
  slug: string;
  details: {
    overview: string;
    features: string[];
    techStack: string[];
    userRoles: {
      role: string;
      description: string;
    }[];
    challenges: string[];
    futureEnhancements: string[];
  };
}

export const projects: Project[] = [
  {
    title: "My Portfolio",
    description:
      "A personal developer portfolio showcasing my skills, projects, blog, and resume.",
    logo: "https://res.cloudinary.com/da1pmfwy2/image/upload/v1754905764/WhatsApp_Image_2025-08-11_at_15.19.04_6094f98b_lsa1nn.jpg",
    link: "https://github.com/yourusername/my-portfolio",
    slug: "my-portfolio",
    details: {
      overview: "A modern, responsive developer portfolio built with Next.js and TypeScript. This personal website serves as a comprehensive showcase of my technical skills, professional projects, and career journey. The portfolio features a unique VS Code-inspired design that provides an immersive browsing experience while demonstrating advanced frontend development capabilities.",
      features: [
        "Interactive VS Code-inspired interface with file explorer and tabs",
        "Dark/light theme toggle with smooth transitions",
        "Responsive design optimized for all devices",
        "Dynamic project showcase with detailed descriptions",
        "Contact form with email integration",
        "Blog section for technical articles and insights",
        "Skills visualization with progress indicators",
        "Downloadable resume with live preview"
      ],
      techStack: [
        "Next.js 14",
        "TypeScript",
        "React",
        "CSS Modules",
        "Framer Motion",
        "EmailJS",
        "Vercel Hosting",
        "Responsive Design"
      ],
      userRoles: [
        {
          role: "Visitors",
          description: "Browse projects, read blog posts, view skills, and contact the developer"
        },
        {
          role: "Admin",
          description: "Manage blog posts, update project information, and monitor site analytics"
        }
      ],
      challenges: [
        "Creating a realistic VS Code interface that works across all screen sizes",
        "Implementing smooth animations without performance impact",
        "Managing complex state for the file explorer and tab system",
        "Ensuring accessibility while maintaining the unique design"
      ],
      futureEnhancements: [
        "Integration with GitHub API for real-time project updates",
        "Interactive terminal with actual commands",
        "Dark mode preference persistence",
        "Multi-language support",
        "Advanced filtering for projects by technology"
      ]
    }
  },
  {
    title: "SkillSphere",
    description:
      "A personalized learning platform built with the MERN stack, offering curated courses, progress tracking, and skill assessments.",
    logo: "https://res.cloudinary.com/da1pmfwy2/image/upload/v1754905661/WhatsApp_Image_2025-08-11_at_15.17.25_88a4c031_b72tr0.jpg",
    link: "https://github.com/yourusername/skillsphere",
    slug: "skillsphere",
    details: {
      overview: "SkillSphere is a comprehensive learning management system designed to bridge the gap between learners and quality educational content. Built with the MERN stack, this platform offers personalized learning paths, interactive courses, and real-time progress tracking. It leverages AI-driven recommendations to suggest courses based on user interests and learning patterns, creating a truly personalized educational experience.",
      features: [
        "AI-powered course recommendations based on user behavior",
        "Interactive video lessons with progress tracking",
        "Skill assessment quizzes and certification system",
        "Personalized learning paths with milestone achievements",
        "Discussion forums for peer learning and Q&A",
        "Instructor dashboard for course creation and management",
        "Real-time notifications for course updates and deadlines",
        "Gamification elements with badges and leaderboards"
      ],
      techStack: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "JWT Authentication",
        "Socket.io",
        "Cloudinary",
        "Stripe Integration"
      ],
      userRoles: [
        {
          role: "Learners",
          description: "Enroll in courses, track progress, take assessments, and earn certificates"
        },
        {
          role: "Instructors",
          description: "Create and manage courses, upload content, monitor student progress, and respond to queries"
        },
        {
          role: "Admins",
          description: "Manage platform content, user accounts, course approvals, and system analytics"
        }
      ],
      challenges: [
        "Implementing real-time progress tracking across multiple devices",
        "Creating scalable video streaming infrastructure",
        "Building an effective recommendation algorithm",
        "Managing complex user permissions and content access"
      ],
      futureEnhancements: [
        "Live streaming classes with interactive features",
        "Mobile app with offline learning capabilities",
        "Integration with LinkedIn for certificate sharing",
        "Advanced analytics dashboard for learning insights",
        "VR/AR learning experiences for practical courses"
      ]
    }
  },
  {
    title: "Customized Product Platform",
    description:
      "A full-stack MERN eCommerce platform designed to allow users to customize and purchase products with a seamless end-to-end experience.",
    logo: "https://res.cloudinary.com/da1pmfwy2/image/upload/v1754905390/WhatsApp_Image_2025-08-11_at_15.10.19_5ed6da3d_tfnomd.jpg",
    link: "https://github.com/yourusername/customized-product-platform",
    slug: "customized-product-platform",
    details: {
      overview: "A revolutionary eCommerce platform that transforms the traditional online shopping experience by enabling customers to create personalized products. This full-stack MERN application provides an intuitive customization interface where users can design their own products with real-time previews, making every purchase unique. The platform seamlessly integrates product customization, secure payments, and order management into a cohesive user experience.",
      features: [
        "Real-time product customization with live preview",
        "Advanced product configurator with multiple options",
        "Image upload and custom text addition capabilities",
        "3D product visualization for better user experience",
        "Secure payment processing with multiple gateways",
        "Order tracking and status notifications",
        "Admin panel for product and design management",
        "Customer review and rating system"
      ],
      techStack: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "Three.js",
        "Stripe API",
        "AWS S3",
        "SendGrid"
      ],
      userRoles: [
        {
          role: "Customers",
          description: "Customize products, place orders, track shipments, and leave reviews"
        },
        {
          role: "Designers",
          description: "Create and upload custom design templates for customer use"
        },
        {
          role: "Admins",
          description: "Manage products, approve custom designs, handle orders, and monitor analytics"
        }
      ],
      challenges: [
        "Implementing real-time 3D product visualization",
        "Handling large file uploads for custom designs",
        "Calculating dynamic pricing based on customization",
        "Ensuring print-ready file generation"
      ],
      futureEnhancements: [
        "AR try-on features for products",
        "AI-powered design suggestions",
        "Bulk order customization tools",
        "Integration with print-on-demand services",
        "Social sharing of custom designs"
      ]
    }
  },
  {
    title: "AgriRent - Agricultural Equipment Rental System",
    description:
      "A comprehensive agricultural equipment rental platform connecting farmers with machinery owners.",
    logo: "https://res.cloudinary.com/da1pmfwy2/image/upload/v1754904911/WhatsApp_Image_2025-08-11_at_15.04.55_012c6207_ocin6w.jpg",
    link: "https://github.com/yourusername/agrirent",
    slug: "agrirent",
    details: {
      overview: "AgriRent is a specialized agricultural equipment rental platform that connects farmers who need machinery with equipment owners who have idle resources. This innovative solution addresses the critical challenge of agricultural machinery accessibility, especially for small and medium-scale farmers. The platform facilitates seamless booking, transparent pricing, and reliable service delivery across rural and urban agricultural communities.",
      features: [
        "Equipment listing with detailed specifications and availability",
        "Smart booking system with calendar integration",
        "GPS-based equipment location tracking",
        "Flexible pricing models (hourly, daily, weekly rates)",
        "Farmer and equipment owner verification system",
        "Digital contract and agreement management",
        "Real-time equipment status updates",
        "Payment escrow system for secure transactions"
      ],
      techStack: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "Google Maps API",
        "Twilio SMS",
        "PayPal Integration",
        "Cloudinary"
      ],
      userRoles: [
        {
          role: "Farmers",
          description: "Search and book equipment, schedule rentals, make payments, and rate services"
        },
        {
          role: "Equipment Owners",
          description: "List equipment, set availability and pricing, manage bookings, and track earnings"
        },
        {
          role: "Service Providers",
          description: "Offer delivery, maintenance, and operator services for rented equipment"
        },
        {
          role: "Admins",
          description: "Verify users, manage disputes, monitor platform activity, and ensure quality service"
        }
      ],
      challenges: [
        "Creating accurate GPS-based equipment tracking",
        "Implementing dynamic pricing based on season and demand",
        "Building trust between farmers and equipment owners",
        "Handling equipment damage and insurance claims"
      ],
      futureEnhancements: [
        "IoT integration for real-time equipment monitoring",
        "Predictive maintenance alerts",
        "Mobile app for offline booking capabilities",
        "Integration with weather APIs for optimal scheduling",
        "Equipment sharing pools for community farming"
      ]
    }
  },
];
