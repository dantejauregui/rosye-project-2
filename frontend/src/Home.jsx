import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { WHATSAPP } from './config'
import './home.css'

const SLIDES = ['mandala', 'floral', 'angel']
const SERVICES = [['floral', 'floral'], ['bio', 'biomagnetismo'], ['mandala', 'mandala'], ['angel', 'angelical']]

export default function Home() {
  const { t } = useTranslation()
  const [i, setI] = useState(0), touch = useRef(0)
  const go = n => setI((n + 3) % 3)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => go(i + 1), 7000)
    return () => clearTimeout(id)
  }, [i])
  const wa = `https://wa.me/${WHATSAPP}`

  return <div className="site">
    <header><img src="/img/logo.jpg" alt="Rosa Elvira" /></header>
    <nav>{['home', 'about', 'services', 'contact'].map(id => <a key={id} href={'#' + id}>{t('nav_' + id)}</a>)}</nav>

    <div className="slider" id="home" onTouchStart={e => touch.current = e.touches[0].clientX}
      onTouchEnd={e => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) go(i - Math.sign(d)) }}>
      {SLIDES.map((s, n) => <div key={s} className={'slide' + (n === i ? ' on' : '')}
        style={{ backgroundImage: `url(/img/slide${n + 1}.jpg)` }}>
        <div><h1>{t(s)}</h1><p>{t(s + '_hero')}</p>
          {s === 'mandala' ? <a className="btn" href="/pintar">🎨 {t('start')}</a>
            : <a className="btn" href={wa}>{t('contact')}</a>}</div>
      </div>)}
      <button className="prev" aria-label={t('prev')} onClick={() => go(i - 1)}>‹</button>
      <button className="next" aria-label={t('next')} onClick={() => go(i + 1)}>›</button>
      <div className="dots">{SLIDES.map((s, n) => <button key={s} aria-label={t(s)} aria-current={n === i} onClick={() => go(n)} />)}</div>
    </div>

    <div className="wrap about" id="about">
      <div><h2>{t('offer')} <span>{t('therapies')}</span></h2><p>{t('about')}</p></div>
      <img src="/img/aceites.jpg" alt="" />
    </div>

    <div className="wrap" id="services">
      <h2 className="center">{t('ourServices')}</h2>
      <p className="center">{t('servicesIntro')}</p>
      <div className="grid">{SERVICES.map(([k, img]) => <article key={k}>
        <img src={`/img/${img}.jpg`} alt="" loading="lazy" />
        <h3>{t(k)}</h3><p>{t(k + '_text')}</p>
      </article>)}</div>
    </div>

    <div className="featured"><div className="wrap center">
      <h2>{t('featured')}</h2>
      <p>{t('cta_message')}</p>
      <a className="btn" href="/pintar">🎨 {t('start')}</a>
    </div></div>

    <footer id="contact"><div className="wrap">
      <h2>{t('contactTitle')}</h2>
      <p>{t('phone')}: <a href="tel:+51931811728">931 811 728</a></p>
      <p>Email: <a href="mailto:rosye.yauli@gmail.com">rosye.yauli@gmail.com</a></p>
      <a className="btn green" href={wa}>💬 {t('contact')}</a>
      <p className="note">{t('disclaimer')}</p>
    </div></footer>
  </div>
}
