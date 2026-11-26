// Akash E — portfolio content. This file is the single source of truth.
export interface ResumeLink {
    label: string;
    url: string;
    type: 'primary' | 'secondary';
}
export interface ResumeAbout {
    name: string;
    role: string;
    bio: string;
    facts: string[];
    links: ResumeLink[];
}
export interface ResumeProject {
    name: string;
    desc: string;
    tech: string[];
    url?: string;
}
export interface ResumeSkills {
    frontend: string[];
    backend: string[];
    tools: string[];
}
export interface ResumeContact {
    email: string;
    github: string;
    linkedin: string;
    location: string;
    available: boolean;
}
export interface ResumeData {
    about: ResumeAbout;
    projects: ResumeProject[];
    skills: ResumeSkills;
    contact: ResumeContact;
}

export const resume: ResumeData = {
    about: {
        name: 'Akash E',
        role: 'Aspiring Data Analyst',
        bio: 'Computer Science and Engineering undergraduate aspiring to a Data Analyst role. Hands-on experience with Python, SQL, Pandas, exploratory data analysis, statistical testing, anomaly detection, and data visualization. Interested in turning raw data into clear insights and actionable findings.',
        facts: [
            'B.Tech in Computer Science and Engineering',
            'Program in AI Driven Data Analytics — Entri',
            'Python, SQL & Data Visualization',
            'Based in Kozhikode, Kerala'
        ],
        links: [
            { label: 'GitHub', url: 'https://github.com/Akashe123', type: 'primary' },
            { label: 'LinkedIn', url: 'https://www.linkedin.com/in/akash-e/', type: 'primary' },
            { label: 'Portfolio Repository', url: 'https://github.com/Akashe123/portfolio', type: 'secondary' },
            { label: 'Email', url: 'mailto:akashe830@gmail.com', type: 'secondary' }
        ]
    },

    projects: [
        {
            name: 'Advanced Air Quality Analytics',
            desc: 'Cleaned and analyzed 9,357 hourly records from the UCI Air Quality dataset, handled invalid sensor readings, engineered time-based features, explored pollutant–weather relationships, applied Welch’s t-tests with Holm correction, and flagged potential anomalies using Z-score and Isolation Forest.',
            tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SciPy', 'Scikit-learn', 'Jupyter'],
            url: 'https://github.com/Akashe123'
        },
        {
            name: 'AI Business Analyst Assistant',
            desc: 'Built an AI-powered web application that converts natural-language business questions into SQL queries, executes them on PostgreSQL, and presents interactive charts and actionable insights using Groq LLM and LangChain.',
            tech: ['Python', 'FastAPI', 'Next.js', 'Groq AI', 'PostgreSQL', 'LangChain', 'Recharts'],
            url: 'https://github.com/Akashe123'
        },
        {
            name: 'Excel Dashboard Builder',
            desc: 'Performed end-to-end exploratory data analysis, data cleaning, and statistical evaluation, then created visual reports to communicate findings clearly.',
            tech: ['Python', 'Pandas', 'Matplotlib'],
            url: 'https://github.com/Akashe123'
        },
        {
            name: 'Foodie Flick — Campus Food Ordering App',
            desc: 'Developed a campus food-ordering application with digital token generation, Firebase Authentication, and a real-time database.',
            tech: ['Flutter', 'Firebase'],
            url: 'https://github.com/Akashe123'
        }
    ],

    skills: {
        frontend: [
            'HTML', 'CSS', 'JavaScript', 'Next.js', 'FastAPI',
            'Data Visualization', 'Matplotlib', 'Seaborn', 'Recharts'
        ],
        backend: [
            'Python', 'Pandas', 'NumPy', 'SQL', 'MySQL',
            'PostgreSQL', 'Java', 'C', 'LangChain', 'Groq LLM'
        ],
        tools: [
            'Jupyter Notebook', 'Git', 'GitHub', 'VS Code',
            'Scikit-learn', 'SciPy', 'Excel', 'Windows', 'Ubuntu'
        ]
    },

    contact: {
        email: 'akashe830@gmail.com',
        github: 'github.com/Akashe123',
        linkedin: 'linkedin.com/in/akash-e',
        location: 'Kozhikode, Kerala, India',
        available: true
    }
};
