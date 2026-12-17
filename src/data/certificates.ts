import type { Certificate } from '../types'
import nlp from '../assets/certificates/nvidia-transformer-nlp.webp'
import pm from '../assets/certificates/nvidia-predictive-maintenance.webp'
import dl from '../assets/certificates/nvidia-deep-learning.webp'

// Add a certificate: drop the image in src/assets/certificates, import it, append an entry.
export const certificates: Certificate[] = [
  { id: 'pm', title: 'Applications of AI for Predictive Maintenance', issuer: 'NVIDIA', date: 'December 8, 2026', image: pm, category: 'AI', skills: ['Predictive maintenance', 'Applied AI'], credentialId: 'VgvnxmdhQTSC7H4pqtZwXg' },
  { id: 'dl', title: 'Fundamentals of Deep Learning', issuer: 'NVIDIA', date: 'November 23, 2026', image: dl, category: 'Machine Learning', skills: ['Deep learning'] },
  { id: 'nlp', title: 'Building Transformer-Based Natural Language Processing Applications', issuer: 'NVIDIA', image: nlp, category: 'AI', skills: ['Transformers', 'Natural Language Processing'] },
]
