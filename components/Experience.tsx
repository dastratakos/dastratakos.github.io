import Image from 'next/image'
import { experiences } from '@/lib/data'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-12">Experience</h2>
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="border-l-2 border-gray-300 dark:border-gray-700 pl-6 sm:pl-8 relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute -left-2 top-0 w-4 h-4 bg-background dark:bg-background border-2 border-gray-300 dark:border-gray-700 rounded-full"></div>
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <h3 className="text-2xl font-semibold">{exp.title}</h3>
                  <span className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
                    {exp.period}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {exp.logo && (
                    <div className="relative w-8 h-8 flex-shrink-0">
                      <Image
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                  <p className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                    {exp.company}
                  </p>
                </div>
                <ul className="list-disc list-outside space-y-2 mt-4 text-gray-600 dark:text-gray-300 pl-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
                {exp.technologies && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-800 rounded-md text-gray-700 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

