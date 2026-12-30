// All site content lives here. Only verified details are included —
// fill in the empty fields (GitHub username, email, organizations, dates)
// with real information and they will appear on the site automatically.

export const profile = {
  name: 'Hitesh Kumar',
  headline: 'Data Analysis · AI Evaluation · Data Annotation',
  summary:
    'I turn raw data into clear answers and help make AI systems more reliable by evaluating and annotating model outputs.',
  githubUsername: '',
  email: 'hkchhonkarwara1@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/hitesh-kumar-b813a4417/',
}

export const careerObjective =
  'To contribute as a Data Analyst and AI Evaluation professional by applying Python, SQL, Excel and Power Query to prepare and analyze data, and by carefully evaluating and annotating AI model outputs against clear guidelines — helping teams make reliable, data-driven decisions and build more trustworthy AI systems.'

export const about = [
  'I work across three connected areas: data analysis, AI evaluation and data annotation. On the analysis side, I clean, shape and query data using Python (Pandas, NumPy), SQL, Excel and Power Query to make it ready for decisions.',
  'On the AI side, I review and compare language model outputs against defined criteria, and label data so that models can be trained and measured more accurately.',
]

export const coreTools = ['Python', 'SQL', 'Excel', 'Power Query', 'Pandas', 'NumPy']

export type SkillGroup = {
  title: string
  items: { name: string; highlight?: boolean }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Data Analysis',
    items: [
      { name: 'Python', highlight: true },
      { name: 'SQL', highlight: true },
      { name: 'Excel', highlight: true },
      { name: 'Power Query', highlight: true },
      { name: 'Pandas', highlight: true },
      { name: 'NumPy', highlight: true },
    ],
  },
  {
    title: 'AI Evaluation',
    items: [
      { name: 'LLM output evaluation' },
      { name: 'Model comparison' },
      { name: 'Response quality review' },
    ],
  },
  {
    title: 'Data Annotation',
    items: [
      { name: 'Data labeling' },
      { name: 'Guideline-based annotation' },
      { name: 'Quality checks' },
    ],
  },
]

export type Experience = {
  role: string
  organization?: string
  period?: string
  description: string
}

export const experience: Experience[] = [
  {
    role: 'Data Analysis',
    description:
      'Cleaning, transforming and querying datasets with Python (Pandas, NumPy), SQL, Excel and Power Query.',
  },
  {
    role: 'AI Evaluation',
    description:
      'Reviewing and comparing language model responses against defined evaluation criteria.',
  },
  {
    role: 'Data Annotation',
    description: 'Labeling data according to annotation guidelines to support AI model development.',
  },
]

export const evaluationCriteria = ['Accuracy', 'Relevance', 'Coherence', 'Instruction following']

export const featuredProject = {
  title: 'GPT-2 vs GPT-5 Model Evaluation',
  summary:
    'A side-by-side evaluation comparing responses from GPT-2 and GPT-5 on the same prompts, reviewing how each model handles the task across a shared set of quality criteria.',
  objective:
    'Understand how an early language model and a modern one differ in the quality of their responses when given identical prompts.',
  approach: [
    'Gave both models the same set of prompts so the comparison is like-for-like.',
    'Reviewed each response against the same evaluation criteria.',
    'Compared the two models criterion by criterion to see where their outputs differ.',
  ],
  criteria: evaluationCriteria,
  tags: ['AI Evaluation', 'LLMs', 'GPT-2', 'GPT-5'],
  url: '' as string,
}
