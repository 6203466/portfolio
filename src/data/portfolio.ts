/**
 * Central portfolio data — generated from Subhash's CV.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Subhash Kumar', displayName: 'Subhash Kumar', firstName: 'SUBHASH', seriesTag: 'THE SERIES',
  originalLabel: 'A SUBHASH ORIGINAL', role: 'Full-Stack Developer',
  tagline: ['Full-Stack Developer', 'React', 'Node.js'],
  intro: 'A B.Tech Computer Science student and full-stack developer building responsive, interactive web applications with HTML, CSS, JavaScript and React.',
  location: 'Bhubaneswar, Odisha', mailto: 'subhashkumar836025@gmail.com', email: 'subhashkumar836025@gmail.com',
  links: { linkedin: 'https://www.linkedin.com/in/subhash-kumar-6b11b3294', github: 'https://github.com/6203466' },
  resumePdf: 'assets/Subhash_Kumar_Resume.pdf',
  portrait: { src: 'assets/portrait-720.webp', srcSet: 'assets/portrait-420.webp 420w, assets/portrait-720.webp 720w, assets/portrait-1100.webp 1100w', alt: 'Subhash Kumar' },
  interests: ['Responsive UI Design', 'REST APIs', 'Game Physics'],
};

export const education = [
  { school: 'Gandhi Institute for Technology (GIFT)', place: 'Bhubaneswar', degree: 'Bachelor of Technology — Computer Science & Engineering', period: 'August 2023 – June 2027', score: 'CGPA 6.87' },
  { school: 'R+2 High School Chandpura', place: 'Begusarai', degree: '12th — PCM', period: '2020 – 2022', score: '73.4%' },
  { school: 'R High School Chandpura', place: 'Begusarai', degree: '10th', period: '2020', score: '75%' },
];

export const experience = [
  { company: 'MoovOn Services & Solutions', role: 'Full Stack Engineer Intern', place: 'Bhubaneswar', period: 'Aug 2026 – Present', points: ['On-site full stack engineering internship.'] },
  { company: 'Glusion Pvt. Ltd.', role: 'Web Development Intern', place: 'Bhubaneswar', period: '45 days', points: ['Built responsive, interactive web applications with HTML5, CSS3 and JavaScript.', 'Collaborated on frontend tasks in real-world development workflows.'] },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  { id: 'drive-mad', title: 'Drive Mad Racing', year: 'Project', genre: 'Game • JavaScript', logline: 'A browser car racing game with 100 challenging levels.', stack: ['HTML5', 'CSS3', 'JavaScript'],
    build: ['Built game physics, obstacle handling, collision detection and level progression. Play it at 6203466.github.io/Game'],
    features: ['100 levels', 'Game physics', 'Collision detection', 'Level progression'], metrics: [{ value: '100', label: 'levels' }],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' }, motif: 'flow' },
  { id: 'ecommerce', title: 'E-Commerce Web App', year: 'Project', genre: 'Web • Frontend', logline: 'A responsive online store with cart, authentication and search.', stack: ['HTML5', 'CSS3', 'JavaScript'],
    build: ['Built a fully responsive e-commerce platform for a smooth online shopping experience.'],
    features: ['Product listings', 'Shopping cart', 'User authentication', 'Search and filters'], metrics: [],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' }, motif: 'tenants' },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  { id: 'languages', title: 'Languages', subtitle: 'Code', skills: [{ name: 'C', mono: 'C' }, { name: 'Java', mono: 'Ja' }, { name: 'Python', mono: 'Py' }] },
  { id: 'frontend', title: 'Frontend', subtitle: 'Interfaces', skills: [{ name: 'HTML5', mono: 'HT' }, { name: 'CSS3', mono: 'CS' }, { name: 'JavaScript', mono: 'Ja' }, { name: 'React.js', mono: 'Re' }] },
  { id: 'backend', title: 'Backend', subtitle: 'Server side', skills: [{ name: 'Node.js', mono: 'No' }, { name: 'Express.js', mono: 'Ex' }, { name: 'REST APIs', mono: 'RE' }] },
  { id: 'databases', title: 'Databases', subtitle: 'Data', skills: [{ name: 'MongoDB', mono: 'Mo' }, { name: 'MySQL', mono: 'My' }] },
  { id: 'tools', title: 'Tools', subtitle: 'Daily kit', skills: [{ name: 'VS Code', mono: 'VS' }, { name: 'Git', mono: 'Gi' }, { name: 'GitHub', mono: 'Gi' }] },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  HTML5: ['Drive Mad Racing', 'E-Commerce Web App'], CSS3: ['Drive Mad Racing', 'E-Commerce Web App'], JavaScript: ['Drive Mad Racing', 'E-Commerce Web App'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  { number: 1, title: 'The Beginning', period: '2020 – 2022', synopsis: 'School years in Begusarai.', episodes: [{ code: 'S01 E01', title: 'The Foundation', description: '10th with 75%, then 12th PCM with 73.4%.', tags: ['PCM'], runtime: '2020 – 2022', palette: amber }] },
  { number: 2, title: 'Enter: Computer Science', period: '2023 – 2027', synopsis: 'B.Tech CSE at GIFT Bhubaneswar.', episodes: [{ code: 'S02 E01', title: 'The Engineer', description: 'Computer Science and Engineering, CGPA 6.87.', tags: ['B.Tech', 'CSE'], runtime: 'Aug 2023 – Jun 2027', palette: violet }] },
  { number: 3, title: 'Into The Industry', period: 'Internships', synopsis: 'Hands-on web development.', episodes: [{ code: 'S03 E01', title: 'The Web Developer', description: '45-day internship at Glusion Pvt. Ltd.', tags: ['HTML5', 'CSS3', 'JavaScript'], runtime: '45 days', palette: ocean }, { code: 'S03 E02', title: 'The Full Stack Engineer', description: 'Full Stack Engineer intern at MoovOn Services and Solutions.', tags: ['Full Stack'], runtime: 'Aug 2026 – Present', palette: jade }] },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Current role', title: 'MoovOn', detail: 'Full Stack Engineer intern', palette: crimson },
  { label: 'The game', title: '100 Levels', detail: 'Drive Mad Racing', palette: amber },
  { label: 'The store', title: 'E-Commerce', detail: 'Cart, auth and search', palette: ocean },
  { label: 'Stack', title: 'React + Node', detail: 'Express, MongoDB, MySQL', palette: violet },
  { label: 'Degree', title: 'B.Tech CSE', detail: 'GIFT Bhubaneswar, 2027', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'B.Tech · CSE', lines: ['GIFT Bhubaneswar', '2023 – 2027'] },
  { kicker: 'Skills', title: 'Full Stack', lines: ['React · Node.js · Express.js', 'MongoDB · MySQL'] },
  { kicker: 'Experience', title: 'In The Industry', lines: ['MoovOn Services and Solutions', 'Glusion Pvt. Ltd.'] },
  { kicker: 'Projects', title: 'Two Originals', lines: ['Drive Mad Racing — 100 levels', 'E-Commerce Web App'] },
];

export type ProfileId = 'subhash' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'subhash',
    name: 'Subhash',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, skills first',
    color: '#4cc9ff',
    order: ['story', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Moments', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
