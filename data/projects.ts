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
    link: "https://github.com/2006Sabi/Myprotfolio",
    slug: "my-portfolio",
    details: {
      overview:
        "A modern, responsive developer portfolio built with Next.js and TypeScript. This personal website serves as a comprehensive showcase of my technical skills, professional projects, and career journey. The portfolio features a unique VS Code-inspired design that provides an immersive browsing experience while demonstrating advanced frontend development capabilities.",
      features: [
        "Interactive VS Code-inspired interface with file explorer and tabs",
        "Dark/light theme toggle with smooth transitions",
        "Responsive design optimized for all devices",
        "Dynamic project showcase with detailed descriptions",
        "Contact form with email integration",
        "Blog section for technical articles and insights",
        "Skills visualization with progress indicators",
        "Downloadable resume with live preview",
      ],
      techStack: [
        "Next.js 14",
        "TypeScript",
        "React",
        "CSS Modules",
        "EmailJS",
        "Vercel Hosting",
        "Responsive Design",
      ],
      userRoles: [
        {
          role: "Visitors",
          description:
            "Browse projects, read blog posts, view skills, and contact the developer",
        },
        {
          role: "Admin",
          description:
            "Manage blog posts, update project information, and monitor site analytics",
        },
      ],
      challenges: [
        "Creating a realistic VS Code interface that works across all screen sizes",
        "Implementing smooth animations without performance impact",
        "Managing complex state for the file explorer and tab system",
        "Ensuring accessibility while maintaining the unique design",
      ],
      futureEnhancements: [
        "Integration with GitHub API for real-time project updates",
        "Interactive terminal with actual commands",
        "Dark mode preference persistence",
        "Multi-language support",
        "Advanced filtering for projects by technology",
      ],
    },
  },
  {
    title: "SkillSphere",
    description:
      "A personalized learning platform built with the MERN stack, offering curated courses, progress tracking, and skill assessments.",
    logo: "https://res.cloudinary.com/da1pmfwy2/image/upload/v1754905661/WhatsApp_Image_2025-08-11_at_15.17.25_88a4c031_b72tr0.jpg",
    link: "https://github.com/2006Sabi/Skillshpere_frontend",
    slug: "skillsphere",
    details: {
      overview:
        "SkillSphere is a comprehensive learning management system designed to bridge the gap between learners and quality educational content. Built with the MERN stack, this platform offers personalized learning paths, interactive courses, and real-time progress tracking. It leverages AI-driven recommendations to suggest courses based on user interests and learning patterns, creating a truly personalized educational experience.",
      features: [
        "AI-powered course recommendations based on user behavior",
        "Interactive video lessons with progress tracking",
        "Skill assessment quizzes and certification system",
        "Personalized learning paths with milestone achievements",
        "Discussion forums for peer learning and Q&A",
        "Instructor dashboard for course creation and management",
        "Real-time notifications for course updates and deadlines",
        "Gamification elements with badges and leaderboards",
      ],
      techStack: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "JWT Authentication",
      ],
      userRoles: [
        {
          role: "Learners",
          description:
            "Enroll in courses, track progress, take assessments, and earn certificates",
        },
        {
          role: "Instructors",
          description:
            "Create and manage courses, upload content, monitor student progress, and respond to queries",
        },
        {
          role: "Admins",
          description:
            "Manage platform content, user accounts, course approvals, and system analytics",
        },
      ],
      challenges: [
        "Implementing real-time progress tracking across multiple devices",
        "Creating scalable video streaming infrastructure",
        "Building an effective recommendation algorithm",
        "Managing complex user permissions and content access",
      ],
      futureEnhancements: [
        "Live streaming classes with interactive features",
        "Mobile app with offline learning capabilities",
        "Integration with LinkedIn for certificate sharing",
        "Advanced analytics dashboard for learning insights",
        "VR/AR learning experiences for practical courses",
      ],
    },
  },
  {
    title: "GiftTimez",
    description:
      "A full-stack MERN-based personalized gift eCommerce platform that allows users to customize gifts, manage orders, and enjoy a seamless online shopping experience.",

    logo: "https://res.cloudinary.com/da1pmfwy2/image/upload/v1754905390/WhatsApp_Image_2025-08-11_at_15.10.19_5ed6da3d_tfnomd.jpg",

    link: "https://github.com/2006Sabi/GiftTimez.git",

    slug: "gifttimez",

    details: {
      overview:
        "GiftTimez is a modern personalized gift eCommerce platform developed using the MERN Stack. The application enables customers to browse a wide range of gifts, personalize products with custom details, and securely place orders through an intuitive shopping experience. It includes authentication, shopping cart, wishlist, order management, and an admin dashboard for efficient product and order administration.",

      features: [
        "Secure user authentication using JWT and Bcrypt",
        "Personalized gift customization before purchase",
        "Shopping cart and wishlist functionality",
        "Product search, filtering, and category browsing",
        "Order placement and order history tracking",
        "Responsive UI for desktop and mobile devices",
        "Admin dashboard for product and order management",
        "RESTful API architecture for efficient communication",
      ],

      techStack: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "JavaScript",
        "JWT",
        "Bcrypt",
        "Git",
        "GitHub",
      ],

      userRoles: [
        {
          role: "Customers",
          description:
            "Browse products, customize gifts, manage wishlist and cart, place secure orders, and track their purchases.",
        },
        {
          role: "Admins",
          description:
            "Manage products, categories, users, customer orders, and monitor overall platform activities.",
        },
      ],

      challenges: [
        "Implementing dynamic product customization",
        "Managing secure authentication and authorization",
        "Synchronizing cart and wishlist across user sessions",
        "Designing scalable REST APIs for product and order management",
      ],

      futureEnhancements: [
        "AI-powered personalized gift recommendations",
        "Online payment gateway integration",
        "Real-time order tracking and notifications",
        "Customer product reviews and ratings",
        "Gift reminder and scheduled delivery features",
      ],
    },
  },
  {
    title: "AgriRent - Agricultural Equipment Rental System",
    description:
      "A comprehensive agricultural equipment rental platform connecting farmers with machinery owners.",
    logo: "https://res.cloudinary.com/da1pmfwy2/image/upload/v1754904911/WhatsApp_Image_2025-08-11_at_15.04.55_012c6207_ocin6w.jpg",
    link: "https://github.com/2006Sabi/agri-rentalf",
    slug: "agrirent",
    details: {
      overview:
        "AgriRent is a specialized agricultural equipment rental platform that connects farmers who need machinery with equipment owners who have idle resources. This innovative solution addresses the critical challenge of agricultural machinery accessibility, especially for small and medium-scale farmers. The platform facilitates seamless booking, transparent pricing, and reliable service delivery across rural and urban agricultural communities.",
      features: [
        "Equipment listing with detailed specifications and availability",
        "Smart booking system with calendar integration",
        "GPS-based equipment location tracking",
        "Flexible pricing models (hourly, daily, weekly rates)",
        "Farmer and equipment owner verification system",
        "Digital contract and agreement management",
        "Real-time equipment status updates",
        "Payment escrow system for secure transactions",
      ],
      techStack: ["MongoDB", "Express.js", "React", "Node.js"],
      userRoles: [
        {
          role: "Farmers",
          description:
            "Search and book equipment, schedule rentals, make payments, and rate services",
        },
        {
          role: "Equipment Owners",
          description:
            "List equipment, set availability and pricing, manage bookings, and track earnings",
        },
        {
          role: "Service Providers",
          description:
            "Offer delivery, maintenance, and operator services for rented equipment",
        },
        {
          role: "Admins",
          description:
            "Verify users, manage disputes, monitor platform activity, and ensure quality service",
        },
      ],
      challenges: [
        "Creating accurate GPS-based equipment tracking",
        "Implementing dynamic pricing based on season and demand",
        "Building trust between farmers and equipment owners",
        "Handling equipment damage and insurance claims",
      ],
      futureEnhancements: [
        "IoT integration for real-time equipment monitoring",
        "Predictive maintenance alerts",
        "Mobile app for offline booking capabilities",
        "Integration with weather APIs for optimal scheduling",
        "Equipment sharing pools for community farming",
      ],
    },
  },
  {
    title: "HostelHub",
    description:
      "A smart hostel room allocation and management system built with the MERN stack, featuring priority-based room allocation, student preferences, and comprehensive admin controls.",
    logo: "https://res.cloudinary.com/da1pmfwy2/image/upload/v1785910645/WhatsApp_Image_2026-08-05_at_11.47.13_AM_mxncjb.jpg", // Change this to your logo path
    link: "https://github.com/2006Sabi/Hostel_room_Allocation_System.git", // Change to your GitHub repository
    slug: "hostelhub",
    details: {
      overview:
        "HostelHub is a MERN Stack web application designed to automate hostel room allocation and management. It enables students to submit hostel applications and room preferences while allowing wardens and administrators to efficiently manage room allocation based on priority factors such as academic year, CGPA, distance from hometown, and special categories. The system provides secure authentication, real-time room availability, and transparent allocation processes.",

      features: [
        "Priority-based hostel room allocation algorithm",
        "Student hostel application and room preference selection",
        "Real-time room availability and occupancy tracking",
        "Secure JWT authentication and role-based authorization",
        "Admin dashboard for hostel, room, and student management",
        "Warden approval and rejection workflow",
        "Room transfer request and approval system",
        "Notification system for allocation status updates",
        "Hostel fee management and payment status",
        "Responsive UI for desktop and mobile devices",
      ],

      techStack: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "JWT Authentication",
        "REST API",
        "Cloudinary",
        "OpenCage Geocoding API",
        "CSS",
        "Git & GitHub",
      ],

      userRoles: [
        {
          role: "Students",
          description:
            "Apply for hostel accommodation, select room preferences, view allocation results, request room transfers, and monitor application status.",
        },
        {
          role: "Wardens",
          description:
            "Review hostel applications, approve or reject requests, manage room occupancy, process transfer requests, and monitor hostel operations.",
        },
        {
          role: "Administrators",
          description:
            "Manage students, hostels, rooms, user accounts, allocation rules, and overall system configuration.",
        },
      ],

      challenges: [
        "Designing a fair priority-based room allocation algorithm",
        "Managing concurrent room allocations without conflicts",
        "Implementing secure role-based authentication",
        "Handling real-time room occupancy updates",
        "Building an efficient hostel transfer approval workflow",
      ],

      futureEnhancements: [
        "AI-based room recommendation system",
        "Mobile application using React Native",
        "QR code-based hostel attendance",
        "Online hostel fee payment integration",
        "Maintenance request and complaint management",
        "Email and SMS notification system",
        "Biometric attendance integration",
        "Analytics dashboard with hostel statistics",
      ],
    },
  },
];
