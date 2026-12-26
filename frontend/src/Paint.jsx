import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { render, imageFile } from './draw'
import { PALETTE } from './palette'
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

  // Sin menú de compartir: copia la imagen para pegarla en el chat (no guarda archivos)
  function copy(file) {
    const done = navigator.clipboard?.write && window.ClipboardItem
      ? navigator.clipboard.write([new ClipboardItem({ 'image/png': file })])
      : Promise.reject()
    done.then(() => setStatus('paste'), () => setStatus('noImage'))
  }
  // El botón es un enlace a WhatsApp; en celulares con HTTPS se usa el menú de compartir
  function share(e) {
    if (!strokes.current.length) { e.preventDefault(); return setStatus('empty') }
    const file = imageFile(strokes.current)
    if (!(matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] }))) return copy(file)
    e.preventDefault()
    navigator.share({ files: [file], text: t('message') }).catch(err => {
      if (err.name !== 'AbortError') location.href = wa()
    })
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

  return <main>
    <a className="back" href="/">← {t('home')}</a>
    <canvas ref={canvas} width="1000" height="1000" onPointerDown={down} onPointerMove={move}
      onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up} />
    <p role="status">{status ? t(status) : t('hint')}</p>
    <div className="palette">{PALETTE.map((c, i) =>
      <button key={c} aria-label={`${t('color')} ${i + 1}`} aria-pressed={c === color}
        style={{ background: c }} onClick={() => setColor(c)} />)}</div>
    <div className="row">
      <button onClick={undo}>↩️ {t('undo')}</button>
      <button onClick={reset}>🗑️ {t('reset')}</button>
    </div>
    <a className="big whatsapp" href={wa()} target="_blank" rel="noreferrer" onClick={share}>💬 {t('contact')}</a>
  </main>
}
