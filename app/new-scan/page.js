'use client'

import { useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Upload } from 'lucide-react'

const FASTAPI_URL = 'http://localhost:8888/infer' // direct call to your backend

export default function NewScanPage() {
  const router = useRouter()
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const onPickFile = useCallback((f) => {
    if (!f) return
    setFile(f)
    setError('')
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(URL.createObjectURL(f))
  }, [previewUrl])

  const onInputChange = (e) => {
    const f = e.target.files?.[0] || null
    onPickFile(f)
  }

  const onDrop = (e) => {
    e.preventDefault()
    onPickFile(e.dataTransfer?.files?.[0] || null)
  }
  const onDragOver = (e) => e.preventDefault()

  // File -> base64 (so /result can show the image without re-upload)
  const toDataURL = (f) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
      reader.readAsDataURL(f)
    })

  const onDetect = async () => {
    if (!file) return alert('Please upload an MRI image first.')
    setBusy(true)
    setError('')
    try {
      const form = new FormData()
      form.append('file', file)

      const res = await fetch(FASTAPI_URL, {
        method: 'POST',
        body: form,
      })

      if (!res.ok) {
        const msg = await res.text()
        throw new Error(msg || 'Inference failed')
      }

      const data = await res.json()
      const img64 = await toDataURL(file)

      // Save for /result page
      sessionStorage.setItem('bt_result', JSON.stringify(data))
      sessionStorage.setItem('bt_image', img64)

      router.push('/result')
    } catch (e) {
      setError(String(e.message || e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-bold mb-8">Brain tumor Detection Tool</h1>

      <div className="w-full max-w-xl">
        {/* Upload rectangle */}
        <div
          onDrop={onDrop}
          onDragOver={onDragOver}
          className="mx-auto w-full h-56 sm:h-64 bg-white border border-zinc-300 rounded-2xl flex flex-col items-center justify-center text-center hover:border-zinc-400 transition-colors"
        >
          <label className="block w-full h-full cursor-pointer flex flex-col items-center justify-center">
            <div className="flex flex-col items-center gap-2 px-4">
              <div className="w-12 h-12 flex items-center justify-center text-xl">
                <Upload className='w-5 h-5 text-zinc-600'/>
              </div>
              <div className="text-sm text-zinc-600">
                Drag & drop MRI (PNG/JPG) or click to choose
              </div>
            </div>
            <input
              type="file"
              accept="image/png,image/jpeg"
              onChange={onInputChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Preview */}
        {previewUrl && (
          <div className="mt-4 flex justify-center">
            <img
              src={previewUrl}
              alt="MRI preview"
              className="max-h-56 rounded-xl border border-zinc-200"
            />
          </div>
        )}

        {/* Actions */}
        <div className="mt-5 flex justify-center gap-3">
          <button
            onClick={onDetect}
            disabled={!file || busy}
            className="px-5 py-2.5 rounded-xl bg-black text-white text-sm disabled:opacity-50"
          >
            {busy ? 'Detecting…' : 'Detect'}
          </button>
          {file && (
            <button
              disabled={busy}
              onClick={() => {
                setFile(null)
                setError('')
                if (previewUrl) URL.revokeObjectURL(previewUrl)
                setPreviewUrl(null)
              }}
              className="px-4 py-2.5 rounded-xl border border-zinc-300 text-sm bg-white hover:bg-zinc-50 disabled:opacity-50"
            >
              Reset
            </button>
          )}
        </div>

        {/* Error */}
        {error && <div className="mt-4 text-sm text-red-600">{error}</div>}
      </div>
    </section>
  )
}
