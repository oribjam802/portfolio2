import React from 'react'
import Home from '@pages/Home'
import Profiles from '@components/Profiles/Profiles'
import WorksList from '@components/Works/WorksList'

const MainPage: React.FC = () => {
  return (
    <main className="space-y-28">
      <Home />
      <Profiles />
      <WorksList />
    </main>
  )
}

export default MainPage
