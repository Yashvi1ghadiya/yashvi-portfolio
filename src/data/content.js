export const profile = {
  name: 'Yashvi Ghadiya',
  role: 'full-stack developer',
  location: 'Rajkot, India',
  email: 'ghadiyayashvi@gamil.com',
  github: 'https://github.com/Yashvi1ghadiya',
  linkedin: 'https://www.linkedin.com/in/yashvi-ghadiya-9093b133a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  intro: 'i build useful software with react, .net and node — focused on clean interfaces, solid apis, and details that make products easy to use.',
  about: [
    'i am a developer who enjoys turning vague ideas into clear, working products. i care about readable code, sensible architecture, and interfaces that feel simple to use.',
    'my work spans frontend and backend — from react interfaces to .net and node apis, with relational and nosql databases behind them. i like figuring things out properly.'
  ]
};

export const hobbies = [
  { title: 'painting', text: 'colours, texture, and the calm of making something without a compiler.' },
  { title: 'crochet', text: 'slow stitches, soft yarn, and the joy of turning a line into something you can hold.' },
  { title: 'cool little things', text: 'small experiments, doodles, and ideas that just look fun to make.' }
];

export const skills = [
  { group: 'languages', items: ['C', 'C#', 'Java', 'TypeScript', 'JavaScript', 'Python'] },
  { group: 'backend', items: ['ASP.NET Core', '.NET Web API', 'Node.js', 'Express.js', 'Nest.js'] },
  { group: 'frontend', items: ['React.js', 'Next.js', 'HTML', 'CSS'] },
  { group: 'databases', items: ['SQL', 'NoSQL', 'MongoDB', 'MariaDB'] },
  { group: 'tools & concepts', items: ['Git', 'GitHub', 'REST APIs', 'JWT Authentication', 'Entity Framework Core', 'OOP', 'DBMS'] }
];

export const projects = [
  {
    name: 'Student Project Management System',
    kind: 'web application',
    tone: 'clay',
    description: 'a system for organizing student projects, users, and workflows.',
    stack: ['ASP.NET Core', 'C#', 'Entity Framework Core', 'SQL Server'],
    live: '',
    source: ''
  },
  {
    name: 'Healora — OPD Management',
    kind: 'full-stack application',
    tone: 'sage',
    description: 'an outpatient management platform for patient, doctor, appointment, and treatment flows.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MariaDB'],
    live: '',
    source: ''
  },
  {
    name: 'LoanGuard',
    kind: 'machine learning application',
    tone: 'gold',
    description: 'loan-default prediction with a trained model and an interactive dashboard.',
    stack: ['Python', 'scikit-learn', 'React.js'],
    live: 'https://loanguard-web.onrender.com/',
    source: ''
  }
];

export const education = [
  {
    school: 'Darshan University',
    qualification: 'B.Tech — Computer Science Engineering',
    detail: 'Rajkot, Gujarat'
  }
];

export const hasEmail = Boolean(profile.email) && !profile.email.includes('example.com');
export const hasGithub = Boolean(profile.github) && !profile.github.includes('yourusername');
export const hasLinkedin = Boolean(profile.linkedin) &&  !profile.linkedin.includes('yourusername');
