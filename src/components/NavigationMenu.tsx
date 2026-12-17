import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ProjectQueries, { NavigationLinks } from '@src/constants/ProjectQueries'
import { createLinkClickHandler } from '@src/utils/scrollUtils'

type Props = {
  isMenuOpen: boolean
  onMenuClose: () => void
}

const NavigationMenu: React.FC<Props> = ({ isMenuOpen, onMenuClose }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const handleLinkClick = createLinkClickHandler(onMenuClose)

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (isHome) {
      handleLinkClick(e, sectionId)
    } else {
      e.preventDefault()
      onMenuClose()
      navigate(`/#${sectionId}`)
    }
  }

  return (
    <>
      <nav className="flex justify-end items-center w-full font-Rokkitt">
        <ul className="flex flex-row justify-center items-center space-x-8 px-4 gap-3">
          {NavigationLinks.map(label => {
            const sectionId = label.toLowerCase()
            return (
              <li key={label} className="flex items-center justify-start">
                <a
                  href={`/#${sectionId}`}
                  onClick={e => handleNavClick(e, sectionId)}
                  className="text-gray-700 hover:text-blue-600 transition-colors pl-3 cursor-pointer font-SchibstedGrotesk"
                >
                  {label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
      {isMenuOpen && (
        <nav className="sm:hidden w-96 h-screen p-10 bg-gray-800 absolute top-0 right-0 z-10">
          <ul className="flex flex-col space-y-8 px-4 py-10">
            {Object.entries(ProjectQueries).map(([id, project]) => (
              <li
                key={id}
                className="flex items-center justify-start before:w-2 before:h-2 before:rounded-full before:content-[''] before:block before:w-0 before:h-0 before:border before:border-white before:rounded-full"
              >
                <a
                  href={`#${id}`}
                  onClick={e => handleLinkClick(e, id)}
                  className="text-gray-700 hover:text-blue-600 transition-colors pl-3 text-white cursor-pointer"
                >
                  {project.corporateTitle}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}

export default NavigationMenu
