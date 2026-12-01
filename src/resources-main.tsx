import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './resources.css'
import ResourcesPage from './pages/ResourcesPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ResourcesPage />
  </StrictMode>,
)
