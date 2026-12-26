import { createRoot } from 'react-dom/client'
import i18n from './i18n'
import Paint from './Paint'
import Home from './Home'
import './style.css'

document.documentElement.lang = i18n.language
createRoot(document.getElementById('root')).render(location.pathname.startsWith('/pintar') ? <Paint /> : <Home />)
