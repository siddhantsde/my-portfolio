export type SkillStatus = 'Advanced' | 'Intermediate' | 'Training / Learning';

export interface SkillItem {
  id: string;
  name: string;
  category: 'core' | 'database' | 'distributed' | 'cloud' | 'pipeline' | 'tool';
  status: SkillStatus;
  itemIcon: 'sql' | 'python' | 'c' | 'linux' | 'git' | 'excel' | 'aws' | 'snowflake' | 'hadoop' | 'spark' | 'kafka' | 'airflow' | 'bi' | 'db' | 'pipeline';
  blockLabel: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: string;
  tech: string[];
  description: string;
  contextTag?: string;
  githubUrl?: string;
  visualType: 'analytics' | 'garden' | 'codorium';
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  start: string;
  status: 'active_training' | 'placement_confirmed';
  statusLabel: string;
  description: string;
  location?: string;
  advancementFrame: 'iron' | 'gold';
}

export interface AcademicMilestone {
  id: string;
  level: string;
  result: string;
  system: string;
  annotation: string;
  heightRatio: number; // for terrain relative elevation (0.0 to 1.0)
  note: string;
  year: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    handle: 'siddhant.k',
    name: 'Siddhant Khandelwal',
    monogram: 'SK',
    title: 'Aspiring Data Engineer',
    playerClass: 'Computer Science Engineering',
    specialization: 'AI & Data Science',
    currentDirection: 'Data Engineering',
    origin: 'Gangapur City, Rajasthan',
    location: 'Gangapur City, Rajasthan, India',
    educationShort: 'B.Tech CSE (AI & Data Science) • Batch 2027',
    college: 'Poornima College of Engineering, Jaipur',
    shortIntro: 'I build things with data and code. Currently exploring the world of Data Engineering.',
    bio: "I'm a Computer Science Engineering student interested in Data Engineering, software and building things with data. Outside technology, I enjoy exploring geography, maps, countries and geopolitics.",
    githubUrl: 'https://github.com/siddhantsde',
    email: 'siddhantkhandelwal.dev@gmail.com',
  },

  navigation: [
    { id: 'spawn', label: 'spawn point', num: '01' },
    { id: 'profile', label: 'about', num: '02' },
    { id: 'projects', label: 'work', num: '03' },
    { id: 'experience', label: 'experience', num: '04' },
    { id: 'inventory', label: 'inventory', num: '05' },
    { id: 'education', label: 'education', num: '06' },
    { id: 'contact', label: 'contact', num: '07' },
  ],

  // 100% verified projects independently developed by Siddhant
  projects: [
    {
      id: 'proj-1',
      title: 'Retail Sales Analytics & Forecasting Dashboard',
      year: '2025',
      category: 'Data Analytics & Forecasting',
      tech: ['Python', 'Streamlit', 'Pandas', 'Scikit-learn', 'Matplotlib'],
      description: 'An interactive dashboard for analysing retail sales data and exploring forecasting.',
      contextTag: 'Independent Build • 2025',
      githubUrl: 'https://github.com/siddhantsde',
      visualType: 'analytics',
    },
    {
      id: 'proj-2',
      title: 'Virtual Herbal Garden',
      year: '2024',
      category: 'Hackathon Project',
      tech: ['SIH 2024'],
      description: 'Developed for Smart India Hackathon 2024 as an independent project.',
      contextTag: 'Smart India Hackathon 2024',
      githubUrl: 'https://github.com/siddhantsde',
      visualType: 'garden',
    },
    {
      id: 'proj-3',
      title: 'Codorium',
      year: '2024',
      category: 'Web Development',
      tech: ['Web Development'],
      description: 'An independent web development project created by Siddhant.',
      contextTag: 'Independent Build • 2024',
      githubUrl: 'https://github.com/siddhantsde',
      visualType: 'codorium',
    },
  ] as ProjectItem[],

  // Verified Experience entries
  experience: [
    {
      id: 'exp-regex',
      role: 'Data Engineering Intern',
      organization: 'REGex Software',
      start: 'September 2026',
      status: 'active_training',
      statusLabel: 'Currently Active • Training Phase',
      description: 'Currently undergoing Data Engineering and Big Data training.',
      location: 'Jaipur / Remote',
      advancementFrame: 'iron',
    },
    {
      id: 'exp-infosys',
      role: 'Systems Engineer',
      organization: 'Infosys',
      start: 'Selected via College Placement',
      status: 'placement_confirmed',
      statusLabel: 'Selected • Offer Letter Pending',
      description: 'Selected through on-campus recruitment at Poornima College of Engineering. Official offer letter pending; expected deployment at Infosys Mysore Campus.',
      location: 'Mysore, Karnataka',
      advancementFrame: 'gold',
    },
  ] as ExperienceEntry[],

  // Core skills (SQL, Python, C) with verified proficiencies (NO arbitrary percentages)
  coreSkills: [
    {
      id: 'skill-sql',
      name: 'SQL',
      category: 'database',
      status: 'Advanced',
      itemIcon: 'sql',
      blockLabel: 'Obsidian Tablet',
      description: 'Relational data modeling, complex queries, joins, groupings, and analytical query authoring.',
    },
    {
      id: 'skill-python',
      name: 'Python',
      category: 'core',
      status: 'Intermediate',
      itemIcon: 'python',
      blockLabel: 'Redstone Component',
      description: 'Data manipulation with Pandas, automation scripting, and algorithmic problem-solving.',
    },
    {
      id: 'skill-c',
      name: 'C',
      category: 'core',
      status: 'Intermediate',
      itemIcon: 'c',
      blockLabel: 'Iron Ingot',
      description: 'Foundations of systems programming, memory addressing, pointers, and core data structures.',
    },
  ] as SkillItem[],

  // Data Engineering curriculum & training technologies
  trainingSkills: [
    { id: 'tr-linux', name: 'Linux', category: 'tool', status: 'Training / Learning', itemIcon: 'linux', blockLabel: 'Terminal Core', description: 'Bash commands, process control, and shell environment navigation.' },
    { id: 'tr-git', name: 'Git / GitHub', category: 'tool', status: 'Training / Learning', itemIcon: 'git', blockLabel: 'Version Beacon', description: 'Source code management, commits, branching, and repository collaboration.' },
    { id: 'tr-excel', name: 'Excel', category: 'tool', status: 'Training / Learning', itemIcon: 'excel', blockLabel: 'Grid Matrix', description: 'Tabular data analysis, formulas, lookups, and structured reporting.' },
    { id: 'tr-plsql', name: 'PL/SQL', category: 'database', status: 'Training / Learning', itemIcon: 'db', blockLabel: 'Procedure Block', description: 'Procedural database programming, stored routines, triggers, and cursor logic.' },
    { id: 'tr-aws', name: 'AWS', category: 'cloud', status: 'Training / Learning', itemIcon: 'aws', blockLabel: 'Cloud Conduit', description: 'Cloud infrastructure foundations, compute, and object storage services.' },
    { id: 'tr-snowflake', name: 'Snowflake', category: 'cloud', status: 'Training / Learning', itemIcon: 'snowflake', blockLabel: 'Snow Warehouse', description: 'Cloud data warehousing architecture, virtual warehouses, and analytical stages.' },
    { id: 'tr-hadoop', name: 'Hadoop & HDFS', category: 'distributed', status: 'Training / Learning', itemIcon: 'hadoop', blockLabel: 'Distributed Cluster', description: 'Hadoop distributed storage architecture, nodes, and high-volume data handling.' },
    { id: 'tr-mapreduce', name: 'MapReduce', category: 'distributed', status: 'Training / Learning', itemIcon: 'hadoop', blockLabel: 'Compute Paradigm', description: 'Batch processing methodology across distributed datasets.' },
    { id: 'tr-spark', name: 'Apache Spark', category: 'distributed', status: 'Training / Learning', itemIcon: 'spark', blockLabel: 'Engine Core', description: 'In-memory distributed data processing, DataFrames, and transformation logic.' },
    { id: 'tr-delta', name: 'Delta Lake', category: 'distributed', status: 'Training / Learning', itemIcon: 'spark', blockLabel: 'ACID Storage', description: 'Reliable storage layer with ACID transactions over distributed data lakes.' },
    { id: 'tr-databricks', name: 'Databricks', category: 'cloud', status: 'Training / Learning', itemIcon: 'db', blockLabel: 'Lakehouse Workspace', description: 'Collaborative analytics workspace and managed Apache Spark runtime.' },
    { id: 'tr-etl', name: 'ETL Pipelines', category: 'pipeline', status: 'Training / Learning', itemIcon: 'pipeline', blockLabel: 'Hopper Funnel', description: 'Principles of Extract, Transform, and Load architecture for data pipelines.' },
    { id: 'tr-kafka', name: 'Apache Kafka', category: 'pipeline', status: 'Training / Learning', itemIcon: 'kafka', blockLabel: 'Stream Conduit', description: 'Distributed event streaming and publish-subscribe message log patterns.' },
    { id: 'tr-airflow', name: 'Apache Airflow', category: 'pipeline', status: 'Training / Learning', itemIcon: 'airflow', blockLabel: 'DAG Scheduler', description: 'Workflow orchestration, task scheduling, and programmatic pipeline DAGs.' },
    { id: 'tr-powerbi', name: 'Power BI', category: 'tool', status: 'Training / Learning', itemIcon: 'bi', blockLabel: 'Visual Prism', description: 'Business intelligence reporting, visual data models, and dashboard composition.' },
  ] as SkillItem[],

  // Actual verified academic milestones for terrain illustration
  academicMilestones: [
    {
      id: 'm1-class10',
      level: 'RBSE Class 10',
      result: '95%',
      system: 'Secondary Board Examination',
      annotation: 'Academic peak.',
      heightRatio: 0.95,
      note: 'High academic performance in 10th standard board exams under Rajasthan Board (RBSE).',
      year: '2021',
    },
    {
      id: 'm2-class12',
      level: 'RBSE Class 12',
      result: '67%',
      system: 'Higher Secondary (Science)',
      annotation: 'Unexpected plot twist.',
      heightRatio: 0.45,
      note: 'A challenging academic dip in senior secondary that reshaped perspective and work ethic.',
      year: '2023',
    },
    {
      id: 'm3-btech',
      level: 'B.Tech Engineering',
      result: '7.7 CGPA',
      system: 'Through Semester 6',
      annotation: 'Still progressing.',
      heightRatio: 0.72,
      note: 'Pursuing Computer Science (AI & Data Science) at Poornima College of Engineering, Jaipur.',
      year: '2023–2027',
    },
  ] as AcademicMilestone[],

  educationMeta: {
    institution: 'Poornima College of Engineering',
    location: 'Jaipur, Rajasthan',
    degree: 'B.Tech Computer Science Engineering',
    specialization: 'AI & Data Science',
    batch: '2023–2027',
  },
};
