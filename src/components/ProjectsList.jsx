import { useTranslation } from 'react-i18next'
import projects from '../data/projects'

export default function ProjectsList() {
  const { t, i18n } = useTranslation()

  return (
    <>
      <p className="mb-4 text-sm opacity-70">{t('demoNote')}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(p => (
          <article key={p.id} className="flex flex-col overflow-hidden bg-white dark:bg-gray-800 shadow rounded-xl transition-shadow hover:shadow-lg">
            <img src={p.image} alt={p.title} width="800" height="500" loading="lazy" className="w-full h-auto border-b border-gray-200 dark:border-gray-700" />
            <div className="flex flex-col flex-1 p-5">
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="opacity-80 mb-4 leading-relaxed">{p.description[i18n.language] || p.description.es}</p>
              <ul className="flex flex-wrap gap-2 mb-5">
                {p.tech.map(name => (
                  <li key={name} className="px-2 py-1 text-xs rounded bg-gray-100 dark:bg-gray-700">{name}</li>
                ))}
              </ul>
              <div className="flex gap-3 mt-auto">
                <a href={p.demo} target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm rounded bg-blue-600 hover:bg-blue-700 text-white">
                  {t('viewDemo')}
                </a>
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm rounded bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600">
                  {t('viewCode')}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
