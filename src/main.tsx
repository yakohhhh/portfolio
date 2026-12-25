import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { LangProvider } from './i18n'
import './index.css'

// Pour celles et ceux qui ouvrent la console : un mot, et de quoi signaler une faille.
const big = 'font: 600 26px Geist, system-ui, sans-serif; letter-spacing: -0.04em;'
console.log('%cBuild. %cBreak. %cSecure.', `${big} color:#2f7bff`, `${big} color:#ff3d5a`, `${big} color:inherit`)
console.log(
  'Tu lis le code source ? On devrait parler. · Reading the source? We should talk.\n' +
    '→ aymanmazroui@proton.me\n' +
    '→ Une faille ? / Found a bug? https://aymanmazroui.dev/.well-known/security.txt',
)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </React.StrictMode>,
)
