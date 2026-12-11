// Structured data for the home page (Organization, people, products).
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://prodevopz.jobsio.in/#organization",
      "name": "ProDevOpz",
      "legalName": "ProDevOpz Technologies",
      "url": "https://prodevopz.jobsio.in/",
      "logo": "https://prodevopz.jobsio.in/logo.jpg",
      "image": "https://prodevopz.jobsio.in/logo.jpg",
      "description": "ProDevOpz is a custom software development and technology company building scalable web applications, mobile apps, AI solutions, and software products including Bilkit.",
      "sameAs": [
        "https://linkedin.com/company/prodevopz",
        "https://instagram.com/prodevopz.in",
        "https://github.com/Ammarmaster",
        "https://x.com/Ammarmaster_"
      ],
      "founder": {
        "@type": "Person",
        "@id": "https://prodevopz.jobsio.in/founder/ammar-master#person",
        "name": "Ammar Master",
        "alternateName": ["Jalaluddin Master", "Md Jalaluddin Master"],
        "jobTitle": "Founder & Software Engineer",
        "image": "https://prodevopz.jobsio.in/ammar-master-jalaluddin-master-founder-prodevopz.jpg",
        "url": "https://prodevopz.jobsio.in/founder/ammar-master"
      },
      "member": [
        {
          "@type": "Person",
          "@id": "https://prodevopz.jobsio.in/leadership/saad-mulla#person",
          "name": "Saad Mulla",
          "jobTitle": "Chief Executive Officer (CEO)",
          "url": "https://prodevopz.jobsio.in/leadership/saad-mulla"
        },
        {
          "@type": "Person",
          "@id": "https://prodevopz.jobsio.in/leadership/ruvaid-shaikh#person",
          "name": "Ruvaid Shaikh",
          "jobTitle": "Co-Founder",
          "url": "https://prodevopz.jobsio.in/leadership/ruvaid-shaikh"
        },
        {
          "@type": "Person",
          "@id": "https://prodevopz.jobsio.in/leadership/vaibhav-yalamalle#person",
          "name": "Vaibhav Yalamalle",
          "jobTitle": "Managing Director (MD)",
          "url": "https://prodevopz.jobsio.in/leadership/vaibhav-yalamalle"
        }
      ],
      "address": { "@type": "PostalAddress", "addressCountry": "IN", "addressRegion": "Karnataka" },
      "areaServed": ["IN", "Worldwide"],
      "knowsAbout": ["Web application development", "Mobile app development", "Android apps", "Flutter", "Next.js", "AI and LLM integration", "Restaurant POS software", "ERP and billing software", "Cloud DevOps", "Kubernetes"],
      "slogan": "We build software that ships.",
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "contactprodevopz@gmail.com",
        "contactType": "customer service"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://prodevopz.jobsio.in/#website",
      "url": "https://prodevopz.jobsio.in/",
      "name": "ProDevOpz",
      "description": "Official Web Presence of ProDevOpz - Custom Software Development & Technology Solutions.",
      "publisher": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      }
    },
    {
      "@type": "Person",
      "@id": "https://prodevopz.jobsio.in/founder/ammar-master#person",
      "name": "Ammar Master",
      "alternateName": ["Jalaluddin Master", "Md Jalaluddin Master"],
      "jobTitle": "Founder & Software Engineer",
      "image": "https://prodevopz.jobsio.in/ammar-master-jalaluddin-master-founder-prodevopz.jpg",
      "worksFor": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      },
      "url": "https://prodevopz.jobsio.in/founder/ammar-master",
      "sameAs": [
        "https://x.com/Ammarmaster_",
        "https://github.com/Ammarmaster"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://prodevopz.jobsio.in/leadership/saad-mulla#person",
      "name": "Saad Mulla",
      "jobTitle": "Chief Executive Officer (CEO)",
      "image": "https://prodevopz.jobsio.in/team/saad-mulla-ceo-of-prodevopz.jpg",
      "worksFor": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      },
      "url": "https://prodevopz.jobsio.in/leadership/saad-mulla"
    },
    {
      "@type": "Person",
      "@id": "https://prodevopz.jobsio.in/leadership/ruvaid-shaikh#person",
      "name": "Ruvaid Shaikh",
      "jobTitle": "Co-Founder",
      "image": "https://prodevopz.jobsio.in/team/ruvaid-shaikh-cofounder-of-prodevopz.jpg",
      "worksFor": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      },
      "url": "https://prodevopz.jobsio.in/leadership/ruvaid-shaikh"
    },
    {
      "@type": "Person",
      "@id": "https://prodevopz.jobsio.in/leadership/vaibhav-yalamalle#person",
      "name": "Vaibhav Yalamalle",
      "jobTitle": "Managing Director (MD)",
      "image": "https://prodevopz.jobsio.in/team/vaibhav-yalamalle-md-of-prodevopz.jpg",
      "worksFor": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      },
      "url": "https://prodevopz.jobsio.in/leadership/vaibhav-yalamalle"
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://prodevopz.jobsio.in/bilkit#software",
      "name": "Bilkit",
      "alternateName": ["Bilkit: Restaurant POS Billing", "Bilkit POS", "EzBill"],
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Restaurant POS",
      "operatingSystem": "Android",
      "description": "Bilkit (formerly EzBill) is a restaurant POS and billing app by ProDevOpz for restaurants, cafes, hotels, dhabas, bakeries and cloud kitchens in India: table management, KOT and kitchen display, GST bills, QR menu ordering, thermal printing and sales reports.",
      "downloadUrl": "https://play.google.com/store/apps/details?id=com.ezbill.app",
      "installUrl": "https://play.google.com/store/apps/details?id=com.ezbill.app",
      "sameAs": ["https://play.google.com/store/apps/details?id=com.ezbill.app"],
      "url": "https://prodevopz.jobsio.in/bilkit",
      "image": "https://play-lh.googleusercontent.com/pcsb/AEecphajgjkib2t4xZruY22mP8uCNDi25zswIUFkP1vgHjVjHbd_-2RCwnedj0GkizQDHzOqwUimZI0CdrfYsi26Ybdar0RuG4w=s512",
      "author": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      },
      "creator": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://prodevopz.jobsio.in/s1pro#software",
      "name": "S1Pro",
      "alternateName": ["S1Pro Silent App", "S1 Pro", "S1Pro Auto Mobile Silent Profiler"],
      "applicationCategory": "MobileApplication",
      "operatingSystem": "Android, iOS, Mobile",
      "description": "S1Pro is an automated mobile silent and DND profiler app developed by ProDevOpz. It automatically silences smartphones when entering added target areas and ranges (mosques, colleges, offices, hospitals) and seamlessly restores sound upon exit.",
      "url": "https://prodevopz.jobsio.in/s1pro",
      "image": "https://prodevopz.jobsio.in/products/s1pro-app-icon.png",
      "author": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      },
      "creator": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://prodevopz.jobsio.in/sql-compiler#software",
      "name": "SQLite Studio",
      "alternateName": [
        "Online SQL Compiler",
        "Free Online SQL Compiler",
        "SQL ER Diagram Visualizer",
        "SQLite WebAssembly IDE"
      ],
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "Web, Browser, Cloud",
      "description": "Free in-browser online SQL compiler and interactive database schema ER diagram visualizer powered by SQLite WebAssembly. Execute queries locally with zero latency, inspect foreign key relationships, and export datasets to CSV/JSON.",
      "url": "https://prodevopz.jobsio.in/sql-compiler",
      "sameAs": "https://sqlcompiler.jobsio.in/",
      "image": "https://prodevopz.jobsio.in/products/sql-compiler-app-icon.jpg",
      "author": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      },
      "creator": {
        "@id": "https://prodevopz.jobsio.in/#organization"
      }
    }
  ]
};
