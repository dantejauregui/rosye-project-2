import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import i18n from './i18n'
import Paint from './Paint'
import Home from './Home'
import './style.css'

function App() {
  const [lang, setLang] = useState(i18n.language)
  const change = l => { i18n.changeLanguage(l); sessionStorage.setItem('lang', l); document.documentElement.lang = l; setLang(l) }
  return <>
    <select aria-label="Language" value={lang} onChange={e => change(e.target.value)}>
      {Object.entries(i18n.options.resources).map(([k, v]) => <option key={k} value={k}>{v.translation.language}</option>)}
    </select>
    {location.pathname.startsWith('/pintar') ? <Paint /> : <Home />}
  </>
}
document.documentElement.lang = i18n.language
createRoot(document.getElementById('root')).render(<App />)
