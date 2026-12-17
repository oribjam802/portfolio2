import React, { useRef } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from '@components/Header'
import ScrollToTop from '@components/ScrollToTop'
import Footer from '@components/Footer'
import ProjectProvider from '@contexts/ProjectContext'
import ScrollNavigation from '@components/ScrollNavigation'
import MainPage from '@pages/MainPage'
import WorkDetail from '@pages/WorkDetail'

const App: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ProjectProvider>
        <div className="relative">
          <Header />
          <div ref={scrollRef} className="overflow-scroll h-screen space-y-10">
            <ScrollToTop scrollRef={scrollRef} />
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/works/:id" element={<WorkDetail />} />
            </Routes>
            <Footer />
          </div>
          <ScrollNavigation scrollRef={scrollRef} />
        </div>
      </ProjectProvider>
    </BrowserRouter>
  )
}

export default App
