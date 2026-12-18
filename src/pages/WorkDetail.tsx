import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useProject } from '@contexts/ProjectContext'
import { ProjectId } from '@src/types/ProjectsQueriesType'
import HeadingTitle from '@components/HeadingTitle'
import DescriptionLists from '@components/DescriptionLists'
import SkillLists from '@components/SkillLists'

const WorkDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { getProjectById } = useProject()
  const navigate = useNavigate()

  const handleBackToWorks = () => {
    navigate('/')
    setTimeout(() => {
      document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  const project = id ? getProjectById(id as ProjectId) : undefined

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <p className="text-gray-500">プロジェクトが見つかりませんでした。</p>
        <button
          onClick={handleBackToWorks}
          className="text-sm underline text-gray-700"
        >
          ← トップへ戻る
        </button>
      </div>
    )
  }

  return (
    <main className="w-full max-w-7xl mx-auto px-6 md:px-16 py-12 space-y-20">
      {/* 戻るリンク */}
      <button
        onClick={handleBackToWorks}
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
      >
        ← 一覧へ戻る
      </button>
      <section className="space-y-8">
        <div className="flex items-start justify-between gap-6">
          <HeadingTitle
            index={1}
            title={project.corporateTitle}
            headingType="h2"
            titleEn="WORKS"
          />
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs text-gray-400 font-Rokkitt hover:underline"
            >
              {project.link}
            </a>
          )}
        </div>
        <div className="grid grid-cols-4 gap-4">
          {(Array.isArray(project.images)
            ? project.images
            : [project.images]
          ).map((src, i) => (
            <figure key={i} className="rounded-xl">
              <img
                src={src}
                alt={`${project.corporateTitle} イメージ${i + 1}`}
                className="w-full h-48 object-cover"
              />
            </figure>
          ))}
        </div>
      </section>

      {/* ── Section 2: Goal ── */}
      <section className="space-y-6">
        <HeadingTitle title="課題・目標" headingType="h3" titleEn="Goal" />
        <SkillLists skills={project.technologies} />
        <DescriptionLists
          descriptionTitle={project.goalTitle}
          descriptionDescription={project.goalDescription}
        />
      </section>

      {/* ── Section 3: Solution ── */}
      <section className="space-y-6">
        <HeadingTitle title="施策・成果" headingType="h3" titleEn="Solution" />
        <DescriptionLists
          descriptionTitle={project.resultTitle}
          descriptionDescription={project.resultDescription}
        />
      </section>

      {/* ── Section 4: Role & Points ── */}
      <section className="space-y-10">
        <div className="space-y-6">
          <HeadingTitle title="担当" headingType="h3" titleEn="Term" />
          <DescriptionLists
            descriptionTitle={project.termTitle}
            descriptionDescription={project.termDescription}
          />
        </div>
        <div className="space-y-6">
          <HeadingTitle title="ポイント" headingType="h3" titleEn="Point" />
          <DescriptionLists
            descriptionTitle={project.pointTitle}
            descriptionDescription={project.pointDescription}
          />
        </div>
      </section>
    </main>
  )
}

export default WorkDetail
