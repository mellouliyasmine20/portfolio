import { AudioWaveform, Factory, ShieldAlert } from 'lucide-react'
import type { Project } from '../types'
import { profile } from './profile'

// Edit this file to add or change projects. Replace `github` with the repo URL of each project.
export const projects: Project[] = [
  {
    id: 'voiceher-ai', title: 'VoiceHer AI — Women’s Safety Assistant',
    summary: 'Mobile app that detects distress sounds (screams, calls for help, crying) to support women’s safety.',
    categories: ['Deep Learning', 'Artificial Intelligence'],
    tech: ['Python', 'PANNs CNN14', 'Logistic Regression', 'FSD50K', 'FastAPI', 'Flutter'],
    github: profile.github, status: 'In progress', icon: AudioWaveform, gradient: 'from-lime to-soft',
    problem: 'Detect sounds of distress automatically so that a mobile assistant can support women’s safety.',
    methodology: ['Preparation of the FSD50K audio dataset', 'Audio processing', 'Training and evaluation of PANNs CNN14 and Logistic Regression models'],
    implementation: ['FastAPI API exposing the model', 'Integration with a Flutter mobile application'],
    results: ['Evaluated on 10,231 audio files', 'Screaming: Average Precision 0.71, Precision 0.78, Recall 0.63', 'Crying: Average Precision 0.60, Precision 0.75, Recall 0.50'],
  },
  {
    id: 'fraud-detection', title: 'Bank Fraud Detection',
    summary: 'Classification models to identify fraudulent bank transactions, with a priority on recall.',
    categories: ['Machine Learning', 'Data Science'],
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
    github: profile.github, icon: ShieldAlert, gradient: 'from-lav to-soft',
    objectives: ['Identify fraudulent transactions', 'Limit undetected fraud by prioritising Recall'],
    methodology: ['Classification models', 'Evaluation with Accuracy, Precision, Recall and F1-score', 'Analysis of prediction errors'],
  },
  {
    id: 'sancella-bi', title: 'Production Digitalisation & Business Intelligence — Sancella',
    summary: 'Analysis of production data with KPIs, control thresholds and dashboards for monitoring and alerts.',
    categories: ['Data Science'],
    tech: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'Laravel', 'Blade', 'Power BI', 'SQL'],
    github: profile.github, status: 'End-of-studies internship (Feb – May 2025)', icon: Factory, gradient: 'from-soft to-lime',
    problem: 'Digitalise the production database of Sancella Tunisie and make production monitoring easier.',
    objectives: ['Digitalise data entry for the production department', 'Track production through indicators and dashboards'],
    methodology: ['Analysis of a database of 23,584 production records', 'Design of indicators (efficiency, waste, shrinkage)', 'Control thresholds to detect anomalies'],
    implementation: ['Laravel web application for data entry feeding a dashboard automatically', 'Power BI dashboards for production monitoring', 'Dashboards with tracking, alerts and an intelligent assistant'],
  },
]
