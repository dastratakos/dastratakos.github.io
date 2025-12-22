import Image from 'next/image'
import { personalInfo } from '@/lib/data'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div className="space-y-6 animate-fade-in-up mx-auto lg:mx-0">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              {personalInfo.name}
            </h1>
            <h2 className="text-2xl sm:text-3xl text-gray-500 dark:text-gray-400 font-light">
              {personalInfo.headline}
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
              {personalInfo.valueProposition}
            </p>
            <div className="pt-4">
              <a
                href="#contact"
                className="inline-block px-6 py-3 bg-foreground text-background dark:bg-foreground dark:text-background rounded-md font-medium hover:opacity-90 transition-opacity"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Right: Headshot Image */}
          <div className="relative w-full aspect-[4/5] max-w-md mx-auto lg:max-w-none lg:w-full">
            <div className="relative w-full h-full rounded-lg overflow-hidden">
              <Image
                src="/assets/headshot.jpeg"
                alt={personalInfo.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

