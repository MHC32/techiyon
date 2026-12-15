import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// `npm run dev` serves an empty root; the production build is prerendered.
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
