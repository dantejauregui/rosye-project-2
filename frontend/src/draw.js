import { BRUSH } from './palette'

export function render(canvas, strokes) {
  const x = canvas.getContext('2d'), k = canvas.width / 1000
  x.setTransform(k, 0, 0, k, 0, 0)
  x.clearRect(0, 0, 1000, 1000)
  x.save()
  x.beginPath(); x.arc(500, 500, 492, 0, 7); x.fillStyle = '#fff'; x.fill(); x.clip()
  x.lineCap = x.lineJoin = 'round'; x.lineWidth = BRUSH
  for (const { c, p } of strokes) {
    x.strokeStyle = x.fillStyle = c
    x.beginPath()
    if (p.length === 1) { x.arc(...p[0], BRUSH / 2, 0, 7); x.fill(); continue }
    x.moveTo(...p[0])
    for (let i = 1; i < p.length - 1; i++)
      x.quadraticCurveTo(...p[i], (p[i][0] + p[i+1][0]) / 2, (p[i][1] + p[i+1][1]) / 2)
    x.lineTo(...p[p.length - 1]); x.stroke()
  }
  x.restore()
  x.beginPath(); x.arc(500, 500, 492, 0, 7); x.lineWidth = 10; x.strokeStyle = '#000'; x.stroke()
}

// Imagen con fondo blanco, lista para compartir
export function imageFile(strokes) {
  const c = document.createElement('canvas'); c.width = c.height = 1600
  render(c, strokes)
  const x = c.getContext('2d')
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-over'
  x.fillStyle = '#fff'; x.fillRect(0, 0, 1600, 1600)
  const bytes = Uint8Array.from(atob(c.toDataURL('image/png').split(',')[1]), ch => ch.charCodeAt(0))
  return new File([bytes], 'mi-mandala.png', { type: 'image/png' })
}
