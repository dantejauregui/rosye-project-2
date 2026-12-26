import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
// Cada .json de esta carpeta es un idioma
const files = import.meta.glob('./*.json', { eager: true })
const resources = Object.fromEntries(Object.entries(files).map(([f, m]) => [f.slice(2, -5), { translation: m.default }]))
const wanted = sessionStorage.getItem('lang') || 'es'
i18n.use(initReactI18next).init({ resources, lng: resources[wanted] ? wanted : 'es', fallbackLng: 'es' })
export default i18n
