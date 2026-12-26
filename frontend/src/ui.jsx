import { useTranslation } from 'react-i18next'
const PATHS = {
  brush: 'M9 12l8-8a2.1 2.1 0 013 3l-8 8M7 15c-4 0-2 4-5 5 4 3 9 1 8-2a3 3 0 00-3-3z',
  chat: 'M3 21l1.6-5A9 9 0 1112 21a9 9 0 01-4-1zM9 8.5c0 4 2.500 6.500 6.500 6.500l1-1.500-2.500-1-1 1c-1.500-.500-2.500-1.500-3-3l1-1-1-2.500z',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 010 11h-3',
  trash: 'M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V3h8v3',
  menu: 'M4 7h16M4 12h16M4 17h16',
}
export const Icon = ({ n }) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]} /></svg>

export function Lang() {
  const { i18n } = useTranslation()
  return <select className="pill" aria-label="Idioma / Language" value={i18n.language} onChange={e => {
    i18n.changeLanguage(e.target.value)
    sessionStorage.setItem('lang', e.target.value)
    document.documentElement.lang = e.target.value
  }}>
    {Object.entries(i18n.options.resources).map(([k, v]) => <option key={k} value={k}>{v.translation.language}</option>)}
  </select>
}
