import { Brain, Code2, Eye, Globe, LineChart, Wrench } from 'lucide-react'
import type { SkillGroup } from '../types'
export const skillGroups: SkillGroup[] = [
  { title: 'Programming', icon: Code2, skills: ['Python', 'SQL', 'JavaScript', 'PHP'] },
  { title: 'AI & Machine Learning', icon: Brain, skills: ['Scikit-learn', 'TensorFlow', 'PyTorch'] },
  { title: 'Data Science & BI', icon: LineChart, skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly', 'Power BI', 'Streamlit'] },
  { title: 'Computer Vision', icon: Eye, skills: ['OpenCV', 'CNN'] },
  { title: 'Web & Mobile', icon: Globe, skills: ['Flutter', 'FastAPI', 'Flask', 'Laravel', 'Symfony', 'Angular'] },
  { title: 'Tools', icon: Wrench, skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab'] },
]
