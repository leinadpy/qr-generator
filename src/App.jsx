import { useRef, useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'

const SIZE_OPTIONS = [256, 512, 1024]
const ECC_OPTIONS = [
  { value: 'L', label: 'L (7%)' },
  { value: 'M', label: 'M (15%)' },
  { value: 'Q', label: 'Q (25%)' },
  { value: 'H', label: 'H (30%)' },
]

function isValidUrl(value) {
  if (!value) return false
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function suggestFilename(value) {
  try {
    const url = new URL(value)
    const path = url.pathname.replace(/\/+$/, '').split('/').pop()
    const base = path || url.hostname.replace(/^www\./, '')
    return `qr-${base || 'code'}`
  } catch {
    return 'qr-code'
  }
}

function App() {
  const [link, setLink] = useState('')
  const [size, setSize] = useState(512)
  const [ecc, setEcc] = useState('M')
  const [margin, setMargin] = useState(true)
  const canvasWrapRef = useRef(null)

  const valid = isValidUrl(link)

  const handleDownload = () => {
    const canvas = canvasWrapRef.current?.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = `${suggestFilename(link)}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <main className="min-h-svh flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-slate-900/60 backdrop-blur rounded-2xl shadow-2xl border border-slate-700/60 p-8">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold text-slate-50">QR Generator</h1>
          <p className="text-slate-400 mt-1">
            Pega un link (PDF, formulario, imagen, etc.) y descarga el QR como PNG.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <section className="space-y-4">
            <label className="block">
              <span className="text-sm text-slate-300">Link</span>
              <textarea
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://ejemplo.com/archivo.pdf"
                rows={3}
                className="mt-1 w-full rounded-lg bg-slate-800/80 border border-slate-700 text-slate-100 px-3 py-2 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 resize-none"
              />
              {link && !valid && (
                <span className="text-xs text-rose-400 mt-1 block">
                  El link debe empezar con http:// o https://
                </span>
              )}
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Tamaño de descarga</span>
              <div className="mt-1 flex gap-2">
                {SIZE_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`flex-1 rounded-lg px-3 py-2 text-sm border transition ${
                      size === s
                        ? 'bg-indigo-500 border-indigo-400 text-white'
                        : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    {s}px
                  </button>
                ))}
              </div>
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">
                Corrección de errores
              </span>
              <select
                value={ecc}
                onChange={(e) => setEcc(e.target.value)}
                className="mt-1 w-full rounded-lg bg-slate-800/80 border border-slate-700 text-slate-100 px-3 py-2 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
              >
                {ECC_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-sm text-slate-300 select-none">
              <input
                type="checkbox"
                checked={margin}
                onChange={(e) => setMargin(e.target.checked)}
                className="accent-indigo-500"
              />
              Incluir margen blanco (quiet zone)
            </label>
          </section>

          <section className="flex flex-col items-center justify-center gap-4">
            <div className="bg-white rounded-xl p-4 shadow-lg w-[280px] h-[280px] flex items-center justify-center">
              {valid ? (
                <div
                  ref={canvasWrapRef}
                  className="w-[248px] h-[248px] flex items-center justify-center"
                >
                  <QRCodeCanvas
                    value={link}
                    size={size}
                    level={ecc}
                    marginSize={margin ? 4 : 0}
                    style={{
                      width: '100%',
                      height: '100%',
                      imageRendering: 'pixelated',
                    }}
                  />
                </div>
              ) : (
                <div className="text-slate-400 text-sm text-center px-6">
                  Ingresa un link válido para ver el QR
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={!valid}
              className="w-full rounded-lg bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-medium py-2.5 transition"
            >
              Descargar PNG ({size}px)
            </button>
          </section>
        </div>
      </div>
    </main>
  )
}

export default App
