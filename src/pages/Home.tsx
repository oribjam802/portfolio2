import React from 'react'
import ScrollMouse from '@/components/ScrollMouse'
import WorksHeros from '@/components/WorksHero/WorksHeros'

import gitHubLogo from '/images/img/icon-github.svg'

const Home: React.FC = () => {
  return (
    <div className="space-y-14">
      <section className="relative w-full h-[calc(100vh-12rem)] flex flex-col justify-center items-start max-w-7xl px-16 mx-auto">
        <div className="space-y-10">
          <div className="space-y-5">
            <h1 className="text-5xl font-Rokkitt tracking-extraWide">
              YUKI WADA
            </h1>
            <div className="text-sm font-Rokkitt tracking-extraWide">
              <span className="relative before:absolute before:-right-10 before:top-0 before:bottom-0 before:my-auto before:w-6 before:h-px before:bg-black">
                PORTFOLIO
              </span>
              <span className="text-gray-500 ml-14">Web Designer</span>
              <span className="text-gray-500 ml-2">Front-end Engineer</span>
            </div>
          </div>
          <div>
            <img
              src={gitHubLogo}
              alt="Logo"
              className="inline-block mx-auto w-12"
            />
          </div>
        </div>
        <ScrollMouse />
      </section>
      {/* <WorksHeros /> */}
    </div>
  )
}

export default Home
