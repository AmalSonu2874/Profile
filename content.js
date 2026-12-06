const portfolioData = {
    // --- GENERAL INFO ---
    basics: {
        name: "AMAL SONU",
        location: "Ernakulam, Kerala, India",
        email: "amalsonuoff@gmail.com",
        phone: "+91 8921746693",
        linkedin: "https://www.linkedin.com/in/amal-sonu-09298a320",
        github: "https://github.com/amalsonu",
        portfolio: "https://amalsonu2874.github.io/Profile/"
    },

    // --- RESUME SPECIFIC TEXT ---
    resume: {
        summary: "BCA student specializing in Artificial Intelligence and Data Science with a CGPA of 9.3. Completed a Data Science internship at Sinro Robotics, gaining practical exposure to data-processing and predictive analytics workflows using Python and scikit-learn. Developed ARCADIA, a deep learning-based image classifier for traditional Indian painting styles, achieving 91.48% ensemble accuracy. Interested in applying machine learning, computer vision, and data analysis to real-world problems."
    },

    // --- SKILLS ---
    skills: [
        {
            title: "Programming Languages",
            icon: "code-2",
            resumeText: "Python, SQL, Java, C, JavaScript, Kotlin",
            tags: [
                { name: "Python", iconClass: "devicon-python-plain" },
                { name: "SQL", iconClass: "devicon-mysql-plain" },
                { name: "Java", iconClass: "devicon-java-plain" },
                { name: "C", iconClass: "devicon-c-plain" },
                { name: "JavaScript", iconClass: "devicon-javascript-plain" },
                { name: "Kotlin", iconClass: "devicon-kotlin-plain" }
            ]
        },
        {
            title: "Data Science & Machine Learning",
            icon: "brain-circuit",
            resumeText: "Machine Learning, Deep Learning, Exploratory Data Analysis, Computer Vision, Image Classification",
            tags: [
                { name: "Machine Learning", iconClass: "lucide-cpu" },
                { name: "Deep Learning", iconClass: "lucide-brain" },
                { name: "Exploratory Data Analysis", iconClass: "lucide-chart-no-axes-combined" },
                { name: "Computer Vision", iconClass: "lucide-eye" },
                { name: "Image Classification", iconClass: "lucide-image" }
            ]
        },
        {
            title: "Libraries & Frameworks",
            icon: "library",
            resumeText: "NumPy, scikit-learn, OpenCV, Flask, Pandas, Matplotlib",
            tags: [
                { name: "NumPy", iconClass: "devicon-numpy-plain" },
                { name: "scikit-learn", iconClass: "lucide-brain-circuit" },
                { name: "OpenCV", iconClass: "devicon-opencv-plain" },
                { name: "Flask", iconClass: "devicon-flask-original" },
                { name: "Pandas", iconClass: "devicon-pandas-plain" },
                { name: "Matplotlib", iconClass: "lucide-chart-line" }
            ]
        },
        {
            title: "Web Technologies",
            icon: "layout",
            resumeText: "HTML5, CSS3, Responsive Design",
            tags: [
                { name: "HTML5", iconClass: "devicon-html5-plain" },
                { name: "CSS3", iconClass: "devicon-css3-plain" },
                { name: "Responsive Design", iconClass: "lucide-monitor-smartphone" }
            ]
        },
        {
            title: "Computer Skills",
            icon: "monitor",
            resumeText: "Data Handling, Digital Documentation, File Management, Technical Workflows",
            tags: [
                { name: "Data Handling", iconClass: "lucide-database" },
                { name: "Digital Documentation", iconClass: "lucide-file-text" },
                { name: "File Management", iconClass: "lucide-folder-cog" },
                { name: "Technical Workflows", iconClass: "lucide-workflow" }
            ]
        }
    ],

    // --- JOURNEY (EDUCATION & EXPERIENCE) ---
    journey: [
        {
            type: "EDUCATION",
            title: "Bachelor of Computer Applications (AI & Data Science)",
            institution: "Chinmaya Vishwa Vidyapeeth",
            location: "Onakkoor, Ernakulam, Kerala | Aug 2024 - Aug 2027",
            description: "Currently pursuing the BCA programme with a CGPA of 9.3.",
            link: ""
        },
        {
            type: "EXPERIENCE",
            title: "Data Science Intern",
            institution: "Sinro Robotics Pvt. Ltd.",
            location: "Vyttila, Ernakulam, Kerala | May 2026 - Jun 2026",
            description: "Supported data-processing and predictive analytics workflows using Python and scikit-learn. Collaborated with the technical team in developing machine learning models for predictive analytics.",
            link: "https://www.linkedin.com/posts/amal-sonu-09298a320_completed-an-ai-data-science-internship-activity-7479789120119222272-dOWj"
        },
        {
            type: "EXPERIENCE",
            title: "Information Technology Support Assistant",
            institution: "Janshree E Kendram",
            location: "Elanji, Ernakulam, Kerala | Jun 2025",
            description: "Assisted users with digital services and government portals. Maintained digital documentation and supported technology-related operations.",
            link: "https://www.linkedin.com/posts/amal-sonu-09298a320_completed-my-1-month-data-entry-assistant-activity-7353841900317016065-1G6j"
        }
    ],

    // --- CERTIFICATIONS & ACHIEVEMENTS ---
    certificates: [
        {
            title: "Galactic Problem Solver",
            issuer: "NASA International Space Apps Challenge 2024",
            description: "Recognized as a Galactic Problem Solver (October 2024).",
            link: "https://www.linkedin.com/posts/amal-sonu-09298a320_issued-by-nasa-international-space-apps-activity-7351640921995677696-Nm3W"
        },
        {
            title: "Introduction to Python",
            issuer: "Analytics Vidhya",
            description: "Certification (July 2025).",
            link: "https://www.linkedin.com/posts/amal-sonu-09298a320_issued-by-analytics-vidhya-date-july-13-activity-7351641498230132736-WxCt"
        },
        {
            title: "Tech Project Expo Participant",
            issuer: "Department of CST",
            description: "Participated in the Department of CST Tech Project Expo (October 2026).",
            link: ""
        },
        {
            title: "Introduction to Networking Basics",
            issuer: "Cisco Networking Academy",
            description: "October 2026.",
            link: ""
        }
    ],

    // --- PROJECTS ---
    projects: [
        {
            id: "01",
            title: "ARCADIA: Indian Painting Style Classification",
            subtitle: "ANCIENT RECOGNITION AND CLASSIFICATION FOR ART DISCOVERY",
            description: "Developed a 10-class deep learning image-classification model for traditional Indian painting styles using a dataset of 4,335 images. Implemented a two-phase training pipeline with four deep learning architectures and a weighted soft-voting ensemble that achieved 91.48% accuracy. Integrated the trained model into a Flask-based web interface for image-based painting style classification.",
            bullets: [
                "Developed a 10-class image-classification model for traditional Indian painting styles using a dataset of 4,335 images.",
                "Implemented a two-phase training pipeline using EfficientNet-B0, EfficientNet-V2-S, ConvNeXt-Tiny, and ResNet50. Combined their predictions through a weighted soft-voting ensemble, achieving 91.48% accuracy.",
                "Integrated the trained model into a Flask-based web interface for image-based painting style classification."
            ],
            link: "https://www.linkedin.com/posts/amal-sonu-09298a320_deeplearning-computervision-machinelearning-activity-7484899775192915969-I-dc",
            linkText: "View on LinkedIn",
            featured: true
        }
    ]
};
