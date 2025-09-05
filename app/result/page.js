'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import jsPDF from 'jspdf'

export default function ResultPage() {
  const router = useRouter()
  const [data, setData] = useState(null)
  const [image, setImage] = useState(null)

  useEffect(() => {
    const raw = sessionStorage.getItem('bt_result')
    const img = sessionStorage.getItem('bt_image')
    if (!raw || !img) {
      router.replace('/new-scan')
      return
    }
    try {
      setData(JSON.parse(raw))
      setImage(img)
    } catch {
      router.replace('/new-scan')
    }
  }, [router])

  if (!data) return null

  const label = (data?.prediction?.label || '—').toLowerCase()
  const pct = (Number(data?.prediction?.probability) * 100).toFixed(1)
  const prettyLabel = label.charAt(0).toUpperCase() + label.slice(1)

  // Class-specific explanations in analysis tone
  let classSpecific = []
  let meaningNote = ''
  if (label === 'glioma') {
    classSpecific = [
      'The tumor in this scan looks irregular in shape.',
      'Its edges are not very clear, blending with brain tissue.',
      'It seems to grow inside the brain tissue itself.',
      'The scan shows mixed bright and dark areas inside the tumor.',
    ]
    meaningNote =
      'Gliomas are tumors that grow within brain tissue. They can be slow-growing or aggressive. A doctor may suggest more scans or treatment options.'
  } else if (label === 'meningioma') {
    classSpecific = [
      'The tumor in this scan looks round and smooth.',
      'Its edges are sharp and easy to see.',
      'It seems to be pressing on the brain from the outside.',
      'The scan shows it as a bright, solid-looking mass near the brain surface.',
    ]
    meaningNote =
      'Meningiomas usually grow slowly from the lining around the brain. Many are not cancerous, but they can still cause pressure effects on the brain.'
  } else if (label === 'pituitary' || label === 'pituitary tumor') {
    classSpecific = [
      'The scan shows a small lump in the center of the brain.',
      'The tumor looks well-defined and rounded.',
      'It seems to be sitting close to the eye nerves.',
      'The scan suggests it is inside a small bony space.',
    ]
    meaningNote =
      'Pituitary tumors grow near the gland that controls hormones. Many are benign and treatable, but they can affect vision or hormone balance.'
  } else if (label === 'notumor' || label === 'no tumor') {
    classSpecific = [
      'The scan looks smooth and uniform.',
      'There are no unusual lumps or shapes.',
      'Brain tissue looks evenly balanced without odd bright or dark spots.',
    ]
    meaningNote =
      'No tumor was detected in this scan. This is a good sign, but doctors may still recommend check-ups if symptoms continue.'
  } else {
    classSpecific = [
      'The model matched the scan to this type based on patterns it learned during training.',
    ]
    meaningNote =
      'This is an AI-based prediction. A medical specialist should confirm the findings.'
  }

  const showHowIdentified = !(label === 'notumor' || label === 'no tumor')

  return (
    <section className="flex-1 p-6 flex flex-col items-center justify-center gap-5">
      {/* Result card */}
      <div className="md:w-[50%] w-[95%] bg-white border border-zinc-200 rounded-2xl shadow-md flex flex-col px-6 py-5 overflow-hidden">
        <div className="flex-1 flex flex-col justify-start items-center space-y-4">
          {/* 1) Uploaded MRI Image (centered) */}
          {image && (
            <img
              src={image}
              alt="Uploaded MRI"
              className="max-h-40 w-auto object-contain rounded-lg border border-zinc-200 mx-auto"
            />
          )}

          {/* 2) Tumor Type */}
          <div className="text-4xl text-zinc-800">
            <span className="font-semibold">Tumor Type:</span> {prettyLabel}
          </div>

          {/* 3) Confidence Level */}
          <div className="text-2xl text-zinc-800">
            <span className="font-semibold">Confidence Level:</span> {pct}%
          </div>

          {/* 4) Impression */}
          <div className="text-sm italic text-center">
            “Findings are consistent with {prettyLabel}.”
          </div>

          {/* What this means */}
          <div className="text-sm text-zinc-700 text-center">{meaningNote}</div>

          {/* 5) How was this identified? */}
          {showHowIdentified && (
            <div className="w-full">
              <div className="text-sm font-medium mb-1">
                How was this identified?
              </div>
              <ul className="text-sm text-zinc-700 list-disc pl-5 space-y-1">
                {classSpecific.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() =>
            generatePDF({
              image,
              label: prettyLabel,
              pct,
              meaningNote,
              showHowIdentified,
              classSpecific,
            })
          }
          className="px-5 py-2.5 rounded-xl bg-black text-white text-sm"
        >
          Download Report
        </button>
        <button
          onClick={() => router.push('/new-scan')}
          className="px-5 py-2.5 rounded-xl border border-zinc-300 bg-white text-sm hover:bg-zinc-50"
        >
          Detect Again
        </button>
      </div>
    </section>
  )
}

function generatePDF({
  image,
  label,
  pct,
  meaningNote,
  showHowIdentified,
  classSpecific,
}) {
  const doc = new jsPDF()

  // Title
  doc.setFontSize(18)
  doc.text('Brain Tumor Detection Report', 105, 20, { align: 'center' })

  // Date
  const date = new Date().toLocaleString()
  doc.setFontSize(10)
  doc.text(`Generated on: ${date}`, 20, 30)

  // MRI Image
  if (image) {
    doc.addImage(image, 'JPEG', 60, 40, 90, 90)
  }

  let y = 140
  
  doc.setFontSize(12)
  doc.text(`Tumor Type: ${label}`, 20, y)
  y += 10
  doc.text(`Confidence Level: ${pct}%`, 20, y)

  y += 15
  doc.setFont('helvetica', 'bold')
  doc.text('What this means:', 20, y)
  doc.setFont('helvetica', 'normal')
  y += 8
  doc.text(meaningNote, 20, y, { maxWidth: 170 })

  if (showHowIdentified) {
    y += 20
    doc.setFont('helvetica', 'bold')
    doc.text('How was this identified?', 20, y)
    doc.setFont('helvetica', 'normal')
    y += 8
    classSpecific.forEach((point, i) => {
      doc.text(`• ${point}`, 25, y + i * 8, { maxWidth: 160 })
    })
    y += classSpecific.length * 8
  }

  // Disclaimer
  y += 20
  doc.setFontSize(10)
  doc.setTextColor(150)
  doc.text(
    'Note: This is an AI-based prediction. Please consult a medical specialist for confirmation.',
    20,
    y,
    { maxWidth: 170 }
  )

  // Save PDF
  doc.save('BrainTumorReport.pdf')
}
