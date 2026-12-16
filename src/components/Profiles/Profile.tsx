import React from 'react'
import clsx from 'clsx'
import HeadingTitle from '@components/HeadingTitle'

interface ProfileItem {
  label: string
  value: string
}

interface HistoryItem {
  year: string
  description: string
}

const calcAge = (): number => {
  const BIRTH = new Date(1988, 10 - 1, 12) //月は0からはじまるので、-1する。
  const today = new Date()
  let age = today.getFullYear() - BIRTH.getFullYear()
  const hasNotHadbirthdayYet =
    today.getMonth() < BIRTH.getMonth() ||
    (today.getMonth() === BIRTH.getMonth() && today.getDate() < BIRTH.getDate())
  if (hasNotHadbirthdayYet) age--
  return age
}

const profileData: ProfileItem[] = [
  { label: 'Name', value: '和田 祐樹 （わだ ゆうき）' },
  { label: 'Age', value: `${calcAge()}歳` },
  { label: 'Address', value: '京都府 長岡京市' },
  { label: 'Name', value: '妻・娘・息子' }, // 必要に応じて 'Family' などに変更してください
  { label: 'MBTI', value: 'INFJ-T' },
]

const careers: HistoryItem[] = [
  {
    year: '2019',
    description: 'Web制作会社にてデザイン・コーディングを担当',
  },
  {
    year: '2021',
    description: 'React / Next.js を中心としたフロントエンド開発に従事',
  },
  {
    year: '2023',
    description: 'UI/UXデザインから実装まで一貫して対応',
  },
]

type Props = {
  carouselClass: string
}

const Profile: React.FC<Props> = props => {
  const { carouselClass } = props
  return (
    <div className={clsx(carouselClass, 'space-y-8')}>
      <HeadingTitle
        index={0}
        title="無知だからこそ知ることを大切にする。"
        headingType="h2"
        titleEn="PROFILE"
      />
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
          <img
            src="/images/img/img-me.png"
            alt="YUKI WADAのプロフィール画像"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="text-sm text-black tracking-extraWide">
          自分自身は常に無知であることをスタンスとしています。答えはないかもしれないし、間違っているかもしれません。そのために、経験や対話を諦めず、チャレンジします。それは、常に無知だと思えるからです。
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 md:gap-x-16">
        {/* 左カラム：基本プロフィール */}
        <dl className="space-y-6 text-sm">
          {profileData.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-[100px_1fr] items-baseline"
            >
              <dt className="text-[#777777] tracking-[0.15em] font-normal">
                {item.label}
              </dt>
              <dd className="tracking-[0.08em] font-normal">{item.value}</dd>
            </div>
          ))}
        </dl>

        {/* 右カラム：経歴・年表 */}
        <dl className="relative border-l border-gray-300 space-y-6 ml-2 text-sm">
          {careers.map((item, index) => (
            <div
              key={index}
              className="ml-6 grid grid-cols-[90px_1fr] items-baseline"
            >
              {/* タイムラインのドット */}
              <span
                aria-hidden="true"
                className="absolute -left-[7px] mt-1.5 w-3.5 h-3.5 rounded-full bg-gray-700 border-2 border-white"
              />
              <dt className="text-[#777777] tracking-[0.15em] font-normal">
                {item.year}
              </dt>
              <dd className="tracking-[0.08em] font-normal">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

export default Profile
