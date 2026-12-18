import React from 'react'
import { Link } from 'react-router-dom'
import { useProject } from '@contexts/ProjectContext'
import HeadingTitle from '../HeadingTitle'
import clsx from 'clsx'

const WorksList: React.FC = () => {
  const { projectIds, getProjectById } = useProject()

  return (
    <section
      id="works"
      className="w-full max-w-7xl mx-auto px-16 py-8 space-y-10"
    >
      <HeadingTitle
        index={1}
        title="過去の実績"
        headingType="h2"
        titleEn="WORKS"
      />

      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-12">
        {projectIds.map(id => {
          const project = getProjectById(id)
          if (!project) return null
          return (
            <li key={id} className="space-y-6 group">
              {project.slug ? (
                <Link to={`/works/${project.slug}`} className="space-y-5">
                  <img
                    src={project.imgHero}
                    alt={`${project.corporateTitle}のロゴ`}
                    className="object-contain rounded-xl group-hover:scale-95 group-hover:transition-transform group-hover:duration-500"
                  />
                  <div className="flex flex-col items-start justify-start gap-3">
                    <h3 className="text-base font-bold tracking-wide truncate">
                      {project.corporateTitle}
                    </h3>
                    <div className="text-sm text-gray-600 font-Rokkitt shrink-0">
                      {project.whet}
                    </div>
                  </div>
                  <Link
                    to={`/works/${project.slug}`}
                    className={clsx(
                      'relative tracking-Wide font-normal inline-block w-full mx-auto p-3 overflow-hidden text-center text-sm no-underline bg-black border border-black text-white transition-colors duration-300 z-10',
                      "before:content-[''] before:absolute before:top-0 before:left-0 before:w-0 before:h-full before:bg-white before:transition-all before:duration-300 before:-z-10",
                      "after:content-[''] after:absolute after:top-0 after:bottom-0 after:right-4 after:my-auto after:w-[6px] after:h-[6px] after:border-t after:border-r after:border-white after:rotate-45 group-hover:after:border-black",
                      'group-hover:text-black group-hover:border-black group-hover:before:w-full font-SchibstedGrotesk'
                    )}
                  >
                    DETAIL
                  </Link>
                </Link>
              ) : (
                <div className="space-y-5">
                  <img
                    src={project.imgHero}
                    alt={`${project.corporateTitle}のロゴ`}
                    className="object-contain rounded-xl"
                  />
                  <div className="flex flex-col items-start justify-start gap-3">
                    <h3 className="text-base font-bold tracking-wide truncate">
                      {project.corporateTitle}
                    </h3>
                    <div className="text-sm text-gray-600 font-Rokkitt shrink-0">
                      {project.whet}
                    </div>
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default WorksList
