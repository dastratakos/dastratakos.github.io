import Image from 'next/image'
import { personalSection } from '@/lib/data'

export default function Personal() {
  return (
    <section id="personal" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-12">{personalSection.title}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image on left for desktop, top for mobile */}
          <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/backhand.jpeg"
              alt="Tennis action"
              fill
              className="object-cover"
            />
          </div>
          {/* Text on right for desktop, bottom for mobile */}
          <div className="space-y-4">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {personalSection.content}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

