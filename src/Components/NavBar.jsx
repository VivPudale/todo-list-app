import React from 'react'

const NavBar = () => {
  return (
    <nav className='flex justify-between bg-[#322F82] text-white px-[50px] py-[10px] '>
        <span className='font-bold'>VP Tasks</span>
        <ul className='flex gap-[20px]  cursor-pointer'>
            <li className='hover:font-bold '>
                Home
            </li>
            <li className='hover:font-bold '>
                Your Tasks
            </li>
        </ul>
    </nav>
  )
}

export default NavBar
