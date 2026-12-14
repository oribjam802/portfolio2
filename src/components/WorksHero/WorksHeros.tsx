import React from 'react'
import clsx from 'clsx'
import HeadingTitle from '@components/HeadingTitle'
import ProjectContentsOther from '@/components/ProjectContentsOther'
import { useProject } from '@contexts/ProjectContext'

const WorksHeros: React.FC = () => {
  const { projectIds, getProjectById } = useProject()
  return (
    <>
      {projectIds.map((id, index) => {
        const project = getProjectById(id)
        if (!project) return null
        return (
          <section key={id} className="w-full max-w-7xl mx-auto px-16">
            <HeadingTitle
              index={index}
              title={project.corporateTitle}
              headingType="h2"
              siteLang={project.siteLang}
              whet={project.whet}
            />
            <div className="flex space-x-2 items-start mx-auto px-4">
              <div className="">
                <div className="grid gap-10 grid-template-areasImages justify-start items-start">
                  {Array.isArray(project.images) &&
                    project.images.map((image, index) => (
                      <figure
                        className={clsx(
                          'overflow-hidden',
                          `grid-area${index + 1}`
                        )}
                        key={index}
                      >
                        <img
                          src={image}
                          alt={`${project.corporateTitle}のイメージ${index + 1}`}
                          className="w-full"
                        />
                      </figure>
                    ))}
                  {!Array.isArray(project.images) && project.images && (
                    <figure className="grid-area1">
                      <img
                        src={project.images}
                        alt={`${project.corporateTitle}のイメージ`}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </figure>
                  )}
                </div>
              </div>
            </div>
          </section>
        )
      })}
      <div className="relative w-full h-screen flex flex-col max-w-7xl mx-auto px-5 py-8 space-y-5 justify-center">
        <ProjectContentsOther />
      </div>
    </>
  )
}

export default WorksHeros
