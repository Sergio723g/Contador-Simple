import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'/* define donde empieza el codigo de react (la raiz de react) */
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
