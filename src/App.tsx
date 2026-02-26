import logo from '../public/Logo.svg'
import { AppInventory } from './pages/AppInventory'

import { AppPage } from './pages/AppPage'
import { NavLink, Route, Routes, useLocation } from 'react-router'
import { Settings } from './pages/Settings'

const LINKS = [
  {
    name: "Apps Discovery",
    link: "/discovery"
  },
  {
    name: "Apps Inventory",
    link: "/inventory"
  },
  {
    name: "Settings",
    link: "/settings"
  },
]

function App() {

  let location = useLocation();
  console.log(location)

  return (
    <>
      <div className='h-lvh w-lvw bg-[#2E2E2E] flex flex-row'>
        <div className='bg-[#393939] p-6'>
          <img src={logo} className='mb-5'/>
          {LINKS.map(link => 
            <NavLink to={link.link}>
              <div className={`
                font-medium 
                uppercase p-2 
                text-[#FFFFFFDE] 
                ${location.pathname === link.link?"border-l-2":""}`}>
                {link.name}
              </div>
            </NavLink>
          )}
        </div>
        <Routes>
          <Route path="discovery" element={<AppPage />} />
          <Route path="inventory" element={<AppInventory />} />
          <Route path="settings" element={<Settings />} />
        </Routes>
      </div>
    </>
  )
}

export default App
