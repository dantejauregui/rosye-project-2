import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { render, imageFile } from './draw'
import { PALETTE } from './palette'
import { Icon, Lang } from './ui'
import { WHATSAPP } from './config'

export default function Paint() {
  const { t } = useTranslation()
  const canvas = useRef(), strokes = useRef([]), active = useRef(null)
  const [color, setColor] = useState(PALETTE[0])
  const [status, setStatus] = useState('')
  const key = 'mandala'
  const redraw = () => render(canvas.current, strokes.current)

  // El dibujo se conserva solo en este celular, por si se recarga la página
  useEffect(() => {
    try { strokes.current = JSON.parse(localStorage.getItem(key)) || [] } catch {}
    redraw()
  }, [])
  function changed() {
    try { localStorage.setItem(key, JSON.stringify(strokes.current)) } catch {}
    setStatus('')
  }
  const wa = () => `https://wa.me/${WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent(t('message'))}`

  // Paso 1: guardar la imagen. En iPhone se usa el menú "Guardar imagen" para que llegue a Fotos
  async function save() {
    if (!strokes.current.length) return setStatus('empty')
    const file = imageFile(strokes.current)
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
    if (ios && navigator.canShare?.({ files: [file] })) {
      setStatus('iosSave')
      try { await navigator.share({ files: [file] }) } catch { return }
    } else {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(file); a.download = file.name; a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 10000)
    }
    setStatus('attach')
  }
  const point = e => {
    const r = canvas.current.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top].map(v => Math.round(v * 1000 / r.width))
  }
  function down(e) {
    if (active.current) return
    const p = point(e)
    if (Math.hypot(p[0] - 500, p[1] - 500) > 492) return
    canvas.current.setPointerCapture(e.pointerId)
    active.current = { id: e.pointerId, s: { c: color, p: [p] } }
    strokes.current = [...strokes.current, active.current.s]
    redraw()
  }
  function move(e) {
    const a = active.current
    if (a?.id !== e.pointerId || a.s.p.length >= 5000) return
    a.s.p.push(point(e)); redraw()
  }
  function up(e) {
    if (active.current?.id !== e.pointerId) return
    active.current = null; changed()
  }
  const undo = () => { if (active.current) return; strokes.current = strokes.current.slice(0, -1); redraw(); changed() }
  const reset = () => { if (confirm(t('confirm'))) { strokes.current = []; redraw(); changed() } }

  return <div className="paint">
    <header><a className="pill" href="/">← {t('home')}</a><Lang /></header>
    <main>
      <canvas ref={canvas} width="1000" height="1000" onPointerDown={down} onPointerMove={move}
        onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} />
      <p role="status">{status ? t(status) : t('hint')}</p>
      <div className="palette">{PALETTE.map((c, i) =>
        <button key={c} aria-label={`${t('color')} ${i + 1}`} aria-pressed={c === color}
          style={{ background: c }} onClick={() => setColor(c)} />)}</div>
      <div className="row">
        <button className="pill" onClick={undo}><Icon n="undo" />{t('undo')}</button>
        <button className="pill" onClick={reset}><Icon n="trash" />{t('reset')}</button>
      </div>
      {status !== 'attach'
        ? <button className="btn wide" onClick={save}>1. {t('saveStep')}</button>
        : <>
          <a className="btn green wide" href={wa()} target="_blank" rel="noreferrer"><Icon n="chat" />2. {t('sendStep')}</a>
          <button className="pill wide again" onClick={save}>{t('saveAgain')}</button>
        </>}
    </main>
  </div>
}
