import React from 'react'
import EmblaCarouselWrap from '@components/EmblaCarouselWrap'
import Profile from '@components/Profiles/Profile'
import Skills from '@components/Profiles/Skills'
import Policy from '@components/Profiles/Policy'
// import HeadingTitle from '@components/HeadingTitle'

const Profiles: React.FC = () => {
  return (
    <section
      id="profile"
      className="relative w-full flex flex-col max-w-7xl mx-auto px-16 py-8 space-y-5 justify-center"
    >
      <EmblaCarouselWrap
        loop={false}
        align="start"
        showDotButton={true}
        className="w-full"
      >
        <Profile carouselClass="flex-[0_0_100%]" />
        <Skills carouselClass="flex-[0_0_100%]" />
        <Policy carouselClass="flex-[0_0_100%]" />
      </EmblaCarouselWrap>
    </section>
  )
}

export default Profiles
