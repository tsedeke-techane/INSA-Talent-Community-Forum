"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

interface FAQProps {
  faqData: Array<{
    question: string
    answer: string
  }>
}

export function FAQ({ faqData }: FAQProps) {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]))
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">FAQ</h2>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="space-y-0">
            {faqData.map((item, index) => (
              <div key={index} className="border-b border-gray-100 last:border-b-0">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors group"
                >
                  <span className="text-base text-gray-700 group-hover:text-gray-900 transition-colors">
                    {item.question}
                  </span>
                  {openItems.includes(index) ? (
                    <ChevronUp className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0 ml-4" />
                  )}
                </button>
                {openItems.includes(index) && (
                  <div className="pb-4 -mt-1">
                    <p className="text-sm text-gray-600 leading-relaxed pl-0">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
