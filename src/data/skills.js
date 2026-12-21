export const otherSkills = [
  { name: 'C', icon: 'Terminal', category: 'Languages', tag: 'Systems & Core' },
  { name: 'C++', icon: 'FileCode2', category: 'Languages', tag: 'DSA & OOP' },
  { name: 'Java', icon: 'Coffee', category: 'Languages', tag: 'OOP & Apps' },
  { name: 'Python', icon: 'Code2', category: 'Languages', tag: 'AI & Scripting' },
  { name: 'Problem Solving', icon: 'Brain', category: 'Core & Tools', tag: 'Algorithms & Logic' },
  { name: 'Project Development', icon: 'Workflow', category: 'Core & Tools', tag: 'End-to-End Builds' },
  { name: 'Database Management', icon: 'Database', category: 'Core & Tools', tag: 'SQL & NoSQL' },
  { name: 'Git & GitHub', icon: 'GitBranch', category: 'Core & Tools', tag: 'Version Control' },
];

export const projectStackSkills = [
  { name: 'React', icon: 'Atom', category: 'Web & Full-Stack', tag: 'UI Library' },
  { name: 'Vite', icon: 'Zap', category: 'Web & Full-Stack', tag: 'Build Tool' },
  { name: 'Tailwind CSS', icon: 'Palette', category: 'Web & Full-Stack', tag: 'Utility Styling' },
  { name: 'Node.js', icon: 'Server', category: 'Web & Full-Stack', tag: 'Backend Runtime' },
  { name: 'Express.js', icon: 'Route', category: 'Web & Full-Stack', tag: 'REST APIs' },
  { name: 'MongoDB', icon: 'Database', category: 'Web & Full-Stack', tag: 'NoSQL Database' },
  { name: 'Firebase', icon: 'Flame', category: 'Web & Full-Stack', tag: 'Auth & Cloud' },
  { name: 'AI/ML', icon: 'Sparkles', category: 'AI & Emerging Tech', tag: 'Intelligent Systems' },
  { name: 'OpenAI API', icon: 'Bot', category: 'AI & Emerging Tech', tag: 'LLM Integration' },
  { name: 'OCR', icon: 'ScanText', category: 'AI & Emerging Tech', tag: 'Text Extraction' },
  { name: 'Barcode Scanning', icon: 'ScanBarcode', category: 'AI & Emerging Tech', tag: 'Product Tracking' },
];

export const allSkills = [...otherSkills, ...projectStackSkills];

export const skillCategories = [
  'All',
  'Languages',
  'Web & Full-Stack',
  'AI & Emerging Tech',
  'Core & Tools',
];
