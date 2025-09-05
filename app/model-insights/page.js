'use client'

import Image from 'next/image'

export default function ModelInsightsPage() {
  return (
    <section className="flex-1 p-6">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Test Accuracy */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm text-center">
          <h2 className="text-2xl font-semibold mb-3">Test Accuracy</h2>
          <p className="text-zinc-600">
            <strong className='text-xl'>Accuracy:</strong> <span className=' text-lg'>98.25%</span> <br />
            <strong className='text-xl'>Loss:</strong> <span className='text-lg'>0.0727</span>
          </p>
        </div>

        {/* Loss Curves */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm flex justify-center flex-col items-center ">
          <h2 className="text-2xl font-semibold mb-3">Loss Curves</h2>
          <Image
            src="/loss.png"
            alt="Loss Curves"
            width={600}
            height={400}
            className="rounded-lg border"
          />
        </div>

        {/* Accuracy Curves */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm flex justify-center flex-col items-center">
          <h2 className="text-2xl font-semibold mb-3">Accuracy Curves</h2>
          <Image
            src="/accuracy.png"
            alt="Accuracy Curves"
            width={600}
            height={400}
            className="rounded-lg border"
          />
        </div>

        {/* Confusion Matrix */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm flex justify-center flex-col items-center">
          <h2 className="text-2xl font-semibold mb-3">Confusion Matrix</h2>
          <Image
            src="/confusion.png"
            alt="Confusion Matrix"
            width={600}
            height={400}
            className="rounded-lg border"
          />
        </div>

        {/* Classification Report */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm space-y-6">
          <h2 className="text-2xl font-semibold mb-3 text-center">Classification Report</h2>
          
          {/* Section 1: Class-wise Metrics */}
          <div>
            <h3 className="font-medium mb-2">1. Class-wise Metrics</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-zinc-200">
                <thead>
                  <tr className="bg-zinc-100">
                    <th className="border px-3 py-2 text-left">Class</th>
                    <th className="border px-3 py-2">Precision</th>
                    <th className="border px-3 py-2">Recall</th>
                    <th className="border px-3 py-2">F1-Score</th>
                    <th className="border px-3 py-2">Support</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border px-3 py-2">Glioma</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">300</td>
                  </tr>
                  <tr>
                    <td className="border px-3 py-2">Meningioma</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">0.96</td>
                    <td className="border px-3 py-2">0.97</td>
                    <td className="border px-3 py-2">306</td>
                  </tr>
                  <tr>
                    <td className="border px-3 py-2">No Tumor</td>
                    <td className="border px-3 py-2">0.99</td>
                    <td className="border px-3 py-2">0.99</td>
                    <td className="border px-3 py-2">0.99</td>
                    <td className="border px-3 py-2">405</td>
                  </tr>
                  <tr>
                    <td className="border px-3 py-2">Pituitary</td>
                    <td className="border px-3 py-2">0.99</td>
                    <td className="border px-3 py-2">0.99</td>
                    <td className="border px-3 py-2">0.99</td>
                    <td className="border px-3 py-2">300</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 2: Overall Accuracy */}
          <div>
            <h3 className="font-medium mb-2">2. Overall Accuracy</h3>
            <p className="text-sm text-zinc-700">
              <strong>Accuracy:</strong> 0.98 (98%) <br />
              <strong>Total Samples:</strong> 1311
            </p>
          </div>

          {/* Section 3: Metrics Averages */}
          <div>
            <h3 className="font-medium mb-2">3. Metrics Averages</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-zinc-200">
                <thead>
                  <tr className="bg-zinc-100">
                    <th className="border px-3 py-2 text-left">Metric Type</th>
                    <th className="border px-3 py-2">Precision</th>
                    <th className="border px-3 py-2">Recall</th>
                    <th className="border px-3 py-2">F1-Score</th>
                    <th className="border px-3 py-2">Support</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border px-3 py-2">Macro Avg</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">1311</td>
                  </tr>
                  <tr>
                    <td className="border px-3 py-2">Weighted Avg</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">0.98</td>
                    <td className="border px-3 py-2">1311</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
