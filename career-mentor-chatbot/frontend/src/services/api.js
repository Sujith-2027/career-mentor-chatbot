import axios from 'axios'

// Render's VITE_API_URL must be the backend service origin, without an /api suffix.
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const api = axios.create({ baseURL: BASE, timeout: 60000 })
api.interceptors.response.use(response => response, error => {
  if (!error.response) {
    error.userMessage = `Could not reach the career API${BASE ? ` at ${BASE}` : ''}. Check that the backend is running and VITE_API_URL points to its Render URL.`
  } else if (error.response.status === 404) {
    error.userMessage = `The API endpoint was not found (404). Check that VITE_API_URL points to the backend service, not the frontend, and that the backend has the requested route.`
  } else if (error.response.status === 503) {
    error.userMessage = 'The career API is starting or its knowledge base is not ready yet. Please try again shortly.'
  } else {
    error.userMessage = error.response.data?.detail || `The career API returned an error (${error.response.status}). Please try again.`
  }
  return Promise.reject(error)
})

export async function sendMessage({ message, history, profile }) {
  const { data } = await api.post('/api/chat/message', { message, history, student_name: profile?.name, skills: profile?.skills || [], interests: profile?.interests || [], education: profile?.education, target_role: profile?.targetRole })
  return data
}
export async function analyseResume({ resumeText, targetRole }) { const { data } = await api.post('/api/chat/resume-analysis', { resume_text: resumeText, target_role: targetRole }); return data }
export async function getSkillGap({ currentSkills, targetJob }) { const { data } = await api.post('/api/chat/skill-gap', { current_skills: currentSkills, target_job: targetJob }); return data }
export async function getInterviewQuestions({ currentSkills, targetJob }) { const { data } = await api.post('/api/chat/interview-questions', { current_skills: currentSkills, target_job: targetJob }); return data }
export async function uploadDocument(file) { const form = new FormData(); form.append('file', file); const { data } = await api.post('/api/documents/upload', form); return data }
export async function healthCheck() { const { data } = await api.get('/api/health'); return data }
