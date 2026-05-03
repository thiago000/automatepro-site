// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles/globals.css'

const root = document.getElementById('root')

if (!root) {
  throw new Error(
    '[AutomatizeMe] Elemento #root não encontrado no index.html.\n' +
    'Verifique se o index.html contém: <div id="root"></div>'
  )
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
)
