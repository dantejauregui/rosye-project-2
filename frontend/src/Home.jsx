import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { WHATSAPP } from './config'
import { Icon, Lang } from './ui'

const SLIDES = ['mandala', 'floral', 'angel']
const SERVICES = [['floral', 'floral'], ['bio', 'biomagnetismo'], ['mandala', 'mandala'], ['angel', 'angelical']]

export default function Home() {
  const { t } = useTranslation()
  const [i, setI] = useState(0), touch = useRef(0)
  const [menu, setMenu] = useState(false)
  const go = n => setI((n + 3) % 3)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => go(i + 1), 7000)
    return () => clearTimeout(id)
  }, [i])
  const wa = `https://wa.me/${WHATSAPP}`

  return <div className="site">
    <header className="top"><div className="bar">
      <a href="#home"><img src="/img/logo.jpg" alt="Rosa Elvira" /></a>
      <nav className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
        {['home', 'about', 'services', 'contact'].map(id => <a key={id} href={'#' + id}>{t('nav_' + id)}</a>)}
      </nav>
      <Lang />
      <button className="pill burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon n="menu" /></button>
    </div></header>

    <div className="slider" id="home" onTouchStart={e => touch.current = e.touches[0].clientX}
      onTouchEnd={e => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) go(i - Math.sign(d)) }}>
      {SLIDES.map((s, n) => <div key={s} className={'slide' + (n === i ? ' on' : '')}
        style={{ backgroundImage: `url(/img/slide${n + 1}.jpg)` }}>
        <div><h1>{t(s)}</h1><p>{t(s + '_hero')}</p>
          <div className="actions">
            <a className="btn green" href={wa}><Icon n="chat" />{t('contact')}</a>
            <a className="btn" href="/pintar"><Icon n="brush" />{t('start')}</a>
          </div></div>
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

    <div className="featured"><div className="band center">
      <h2>{t('featured')}</h2>
      <p>{t('cta_message')}</p>
      <a className="btn" href="/pintar"><Icon n="brush" />{t('start')}</a>
    </div></div>

    <footer id="contact"><div className="wrap">
      <div className="foot">
        <div>
          <h2>{t('contactTitle')}</h2>
          <p>{t('phone')}: <a href="tel:+51931811728">931 811 728</a></p>
          <p>Email: <a href="mailto:rosye.yauli@gmail.com">rosye.yauli@gmail.com</a></p>
        </div>
        <a className="btn green" href={wa}><Icon n="chat" />{t('contact')}</a>
      </div>
      <p className="note">{t('disclaimer')}</p>
    </div></footer>
  </div>
}
