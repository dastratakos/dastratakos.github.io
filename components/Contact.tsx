import { personalInfo } from '@/lib/data'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-8">Get in touch</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          I'm always open to discussing new opportunities, interesting projects, or just having a conversation.
        </p>
        <div className="space-y-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-block text-lg text-accent hover:underline"
          >
            {personalInfo.email}
          </a>
          <div className="flex justify-center gap-6 pt-4">
            {personalInfo.social.github && (
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-foreground transition-colors"
              >
                GitHub
              </a>
            )}
            {personalInfo.social.linkedin && (
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-foreground transition-colors"
              >
                LinkedIn
              </a>
            )}
            {personalInfo.social.twitter && (
              <a
                href={personalInfo.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-foreground transition-colors"
              >
                Twitter
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

