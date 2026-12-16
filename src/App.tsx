import React, { useRef } from 'react'
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from '@components/Header'
import Home from '@pages/Home'
import Footer from '@components/Footer'
import ProjectProvider from '@contexts/ProjectContext'
import ScrollNavigation from '@components/ScrollNavigation'
import Profiles from '@components/Profiles/Profiles'

const App: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <ProjectProvider>
      <div className="relative">
        <Header />
        <div ref={scrollRef} className="overflow-scroll h-screen space-y-10">
          <main className="space-y-14">
            <Home />
            <Profiles />
          </main>
          <Footer />
        </div>
        <ScrollNavigation scrollRef={scrollRef} />
      </div>
    </ProjectProvider>
  )
}

export default App
