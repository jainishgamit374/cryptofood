import React from 'react'
import Header from './component/Header'
import Hero from './component/Hero'

const App = () => {
  return (
    <>
      <div className="w-full h-screen bg-[#333]">
          <Header/>
          <Hero/>
      </div>
    </>
  )
}

export default App