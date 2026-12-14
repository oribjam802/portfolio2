import React from 'react'
import EmblaCarouselWrap from '@components/EmblaCarouselWrap'
import HeadingTitle from '@components/HeadingTitle'

const skills = {
  design: ['Figma', 'Illustrator', 'Photoshop', 'XD'],
  frontend: ['HTML / CSS', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'GSAP'],
  backend: ['Node.js', 'PHP', 'WordPress'],
}

const careers = [
  {
    year: '2019',
    title: 'Webデザイナーとしてキャリアスタート',
    description: 'Web制作会社にてデザイン・コーディングを担当',
  },
  {
    year: '2021',
    title: 'フロントエンドエンジニアへ転向',
    description: 'React / Next.js を中心としたフロントエンド開発に従事',
  },
  {
    year: '2023',
    title: 'フリーランスとして独立',
    description: 'UI/UXデザインから実装まで一貫して対応',
  },
]

const Profiles: React.FC = () => {
  return (
    <section className="relative w-full flex flex-col max-w-7xl mx-auto px-5 py-8 space-y-5 justify-center">
      <EmblaCarouselWrap loop={false} align="start" showDotButton={true} className="w-full">
        {/* Slide 1: プロフィール */}
        <div className="flex-[0_0_100%] min-w-0 space-y-8">
          <HeadingTitle title="Profile" headingType="h3" titleEn="about me" />
          <div className="flex flex-col md:flex-row items-start gap-10">
            <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
              <img
                src="/images/img/profile.jpg"
                alt="YUKI WADAのプロフィール画像"
                className="w-full h-full object-cover"
                onError={e => {
                  ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-3xl font-Rokkitt tracking-extraWide">YUKI WADA</h2>
                <p className="text-sm text-gray-500 font-Rokkitt tracking-extraWide">
                  Web Designer &amp; Front-end Engineer
                </p>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed max-w-lg">
                Webデザインからフロントエンド開発まで、ユーザー体験を中心に設計・実装しています。
                デザインの美しさと実装の堅牢さを両立させることを大切にしています。
              </p>
            </div>
          </div>
        </div>

        {/* Slide 2: スキル */}
        <div className="flex-[0_0_100%] min-w-0 space-y-8">
          <HeadingTitle title="Skills" headingType="h3" titleEn="tech stack" />
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs text-gray-400 font-Rokkitt uppercase tracking-widest">Design</p>
              <div className="flex flex-wrap gap-2">
                {skills.design.map(skill => (
                  <span
                    key={skill}
                    className="bg-gray-700 px-3 py-1 rounded-full text-sm text-white font-Rokkitt"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-gray-400 font-Rokkitt uppercase tracking-widest">Frontend</p>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map(skill => (
                  <span
                    key={skill}
                    className="bg-gray-700 px-3 py-1 rounded-full text-sm text-white font-Rokkitt"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-gray-400 font-Rokkitt uppercase tracking-widest">Backend</p>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map(skill => (
                  <span
                    key={skill}
                    className="bg-gray-700 px-3 py-1 rounded-full text-sm text-white font-Rokkitt"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Slide 3: 経歴 */}
        <div className="flex-[0_0_100%] min-w-0 space-y-8">
          <HeadingTitle title="Career" headingType="h3" titleEn="experience" />
          <ol className="relative border-l border-gray-300 space-y-8 ml-3">
            {careers.map((item, index) => (
              <li key={index} className="ml-6">
                <span className="absolute -left-2 w-4 h-4 rounded-full bg-gray-700 border-2 border-white" />
                <p className="text-xs text-gray-400 font-Rokkitt mb-1">{item.year}</p>
                <p className="text-sm font-bold text-gray-800">{item.title}</p>
                <p className="text-sm text-gray-500 font-Rokkitt">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </EmblaCarouselWrap>
    </section>
  )
}

export default Profiles
