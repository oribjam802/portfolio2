import React from 'react'
import clsx from 'clsx'
import HeadingTitle from '@components/HeadingTitle'
import iconHtml from '/images/img/icon/icon-html.svg'
import iconCss from '/images/img/icon/icon-css.svg'
import iconSass from '/images/img/icon/icon-sass.svg'
import iconJavascript from '/images/img/icon/icon-javascript.svg'
import iconTypescript from '/images/img/icon/icon-typescript.svg'
import iconNext from '/images/img/icon/icon-next.svg'
import iconReact from '/images/img/icon/icon-react.svg'
import iconVite from '/images/img/icon/icon-vite.svg'
import iconRuby from '/images/img/icon/icon-ruby.svg'
import iconAi from '/images/img/icon/icon-ai.svg'
import iconPs from '/images/img/icon/icon-ps.svg'
import iconFigma from '/images/img/icon/icon-figma.svg'

interface SkillItem {
  name: string
  iconSrc: string
}

const devSkills: SkillItem[] = [
  { name: 'HTML5', iconSrc: iconHtml },
  { name: 'CSS3', iconSrc: iconCss },
  { name: 'Sass', iconSrc: iconSass },
  { name: 'Javascript', iconSrc: iconJavascript },
  { name: 'Typescript', iconSrc: iconTypescript },
  { name: 'Next', iconSrc: iconNext },
  { name: 'React', iconSrc: iconReact },
  { name: 'vite', iconSrc: iconVite },
  { name: 'Ruby on Rails', iconSrc: iconRuby },
]

const designSkills: SkillItem[] = [
  { name: 'Adobe illustrator', iconSrc: iconAi },
  { name: 'Adobe Photoshop', iconSrc: iconPs },
  { name: 'Figma', iconSrc: iconFigma },
]
type Props = {
  carouselClass: string
}

export const Skills: React.FC<Props> = props => {
  const { carouselClass } = props
  return (
    <div className={clsx(carouselClass, 'space-y-8')}>
      {/* 上段：プロフィールメッセージ ＋ 右側フェード画像 */}
      <div className="grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-10 lg:gap-12 items-center">
        <div className="space-y-3 tracking-extraWide">
          <HeadingTitle
            index={0}
            title="リスペクトを忘れない"
            headingType="h2"
            titleEn="PROFILE"
          />
          <p className="text-sm text-black tracking-extraWide">
            どんな状況であっても「リスペクト」を大切にしています。最高のチームには常に相手を思いやるリスペクトがあることを経験をしました。全員で真剣にユーザーに向き合い、お互いをプロとして信頼しリスペクトし合う。そんな最高のチームと出会えた経験が、今の自分のスキルとしてあります。
          </p>
        </div>
        <div className="relative w-full h-36 md:h-56 rounded-2xl overflow-hidden">
          <img
            src="/images/img/img-children.png"
            alt="YUKI WADAのプロフィール画像"
            className="w-full h-full object-cover object-center"
          />
          {/* 左側を白く溶け込ませるグラデーションオーバーレイ */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent w-2/3 pointer-events-none"
          />
        </div>
      </div>
      <div className="mt-16">
        <h3 className="text-sm text-[#888888] tracking-[0.2em] font-normal mb-7">
          TOOLS & SKILLS
        </h3>

        <div className="space-y-5">
          {/* 1段目：開発系スキル */}
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-4">
            {devSkills.map(skill => (
              <li key={skill.name} className="flex items-center gap-2.5">
                <img
                  src={skill.iconSrc}
                  alt={skill.name}
                  aria-hidden="true"
                  className="w-6 h-6 shrink-0"
                />
                <span className="text-sm text-black tracking-[0.14em]">
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>

          {/* 2段目：デザインツール系スキル */}
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {designSkills.map(skill => (
              <li key={skill.name} className="flex items-center gap-2.5">
                <img
                  src={skill.iconSrc}
                  alt={skill.name}
                  aria-hidden="true"
                  className="w-6 h-6 shrink-0"
                />
                <span className="text-sm text-black tracking-[0.14em]">
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Skills
