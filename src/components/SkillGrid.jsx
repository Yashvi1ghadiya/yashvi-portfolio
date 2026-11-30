import { skills } from '../data/content';

const shortLabels = {
  C: 'C',
  'C#': 'C#',
  Java: 'JV',
  TypeScript: 'TS',
  JavaScript: 'JS',
  Python: 'PY',
  'ASP.NET Core': '.NET',
  '.NET Web API': 'API',
  'Node.js': 'NODE',
  'Express.js': 'EXP',
  'Nest.js': 'NEST',
  'React.js': 'RCT',
  'Next.js': 'NXT',
  HTML: 'HTML',
  CSS: 'CSS',
  SQL: 'SQL',
  NoSQL: 'NO SQL',
  MongoDB: 'MDB',
  MariaDB: 'MARIA',
  Git: 'GIT',
  GitHub: 'GH',
  'REST APIs': 'REST',
  'JWT Authentication': 'JWT',
  'Entity Framework Core': 'EF',
  OOP: 'OOP',
  DBMS: 'DBMS'
};

export default function SkillGrid() {
  const all = skills.flatMap((group) => group.items);
  return (
    <div className="skill-grid" aria-label="Technical skills">
      {all.map((item) => (
        <span className="skill-tile" key={item} tabIndex="0" aria-label={item}>
          <span>{shortLabels[item] || item.slice(0, 4).toUpperCase()}</span>
          <small>{item}</small>
        </span>
      ))}
    </div>
  );
}
