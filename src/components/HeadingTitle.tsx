import React from 'react'

type Props = {
  headingType: 'h2' | 'h3'
  title: string
  titleEn?: string
  index?: number
  siteLang?: string
  whet?: string
}

const HeadingTitle: React.FC<Props> = ({
  title,
  headingType,
  titleEn,
  index,
  siteLang,
  whet,
}) => {
  const indexNumber =
    index !== undefined ? String(index + 1).padStart(2, '0') : undefined

  if (headingType === 'h2') {
    return (
      <div className="space-y-3 tracking-extraWide">
        <div className="tracking-extraWide text-sm text-gray-700 font-SchibstedGrotesk space-x-8">
          <span>{indexNumber}</span>
          <span>{titleEn}</span>
        </div>
        <h2 className="text-xl font-bold">{title}</h2>
        {siteLang ||
          (whet && (
            <div className="flex justify-between gap-3">
              {siteLang && (
                <div className="tracking-extraWide text-sm text-gray-700 ">
                  {siteLang}
                </div>
              )}
              {whet && (
                <div className="tracking-extraWide text-sm text-gray-700 font-SchibstedGrotesk">
                  {whet}
                </div>
              )}
            </div>
          ))}
      </div>
    )
  } else if (headingType === 'h3') {
    return (
      <div className="space-y-3 tracking-extraWide">
        <div className="tracking-extraWide text-sm text-gray-700 font-SchibstedGrotesk">
          {indexNumber}
        </div>
        <h2 className="text-xl">{title}</h2>
        <div className="flex justify-between gap-3">
          {siteLang && (
            <div className="tracking-extraWide text-sm text-gray-700 ">
              {siteLang}
            </div>
          )}
          {whet && (
            <div className="tracking-extraWide text-sm text-gray-700 font-SchibstedGrotesk">
              {whet}
            </div>
          )}
        </div>
      </div>
    )
  } else {
    return null
  }
}

export default HeadingTitle
