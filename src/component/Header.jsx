import React from 'react'

const Header = () => {
  return (
    <>
        <div className="nav-items border-b border-zinc-200 p-4">
            <div className="logo w-1/3">
                <img className='w-[5vw] h-[5vw] rounded-full' src="../src/assets/logo.jpg" alt="" />
            </div>
            <ul className='w-1/3 flex items-center justify-center gap-[2vw]'>
                <li className='uppercase text-zinc-300'>Home</li>
                <li className='uppercase text-zinc-300'>About</li>
                <li className='uppercase text-zinc-300'>Contact</li>
                <li className='uppercase text-zinc-300'>Cart</li>
            </ul>
        </div>
    </>
  )
}

export default Header