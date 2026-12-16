import React from 'react'
import clsx from 'clsx'
import HeadingTitle from '@components/HeadingTitle'

type Props = {
  carouselClass: string
}

const Policy: React.FC<Props> = props => {
  const { carouselClass } = props

  return (
    <div className={clsx(carouselClass, 'space-y-8')}>
      {/* 上段：プロフィールメッセージ ＋ 右側フェード画像 */}
      <div className="grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-10 lg:gap-12 items-center">
        {/* 左カラム：テキスト */}
        <div className="space-y-3 tracking-extraWide">
          <HeadingTitle
            index={0}
            title="学び続けることを教えてもらう"
            headingType="h2"
            titleEn="PROFILE"
          />
          <p className="text-sm text-black tracking-extraWide">
            これまでの私は、チームやクライアントの期待に全力で応えることを原動力に、営業からデザイン、フロントエンド実装まで領域を広げてきました。ただ、それは同時に大きなプレッシャーでもあり、ある時、体が不調のサインを教えてくれました。{' '}
          </p>
        </div>
        <div className="relative w-full h-36 md:h-56 rounded-2xl overflow-hidden">
          <img
            src="/images/img/img-family.png"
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
      {/* 下段：TOOLS & SKILLS */}
      <p className="text-sm text-black tracking-extraWide">
        しかし、その不調を少しずつ乗り越えてきた現在、私の中から「学び続けたい」という気持ちが消えることはありませんでした。立ち止まった時間を経て気づいたのは、私の根底にあるのは誰かとの競争心ではなく、「仕組みそのものを知りたいという純粋な好奇心」と、「良いチームで最善の着地点をつくるものづくりの魂」だということです。今は自分のコンディションと向き合いながら、外からの期待に応えるためだけでなく、自分自身が面白いと感じる探究心を原動力に、培ってきた経験と新しい学びをチームに還元し続けたいと考えています。
      </p>
    </div>
  )
}

export default Policy
