import React from 'react'

const Navbar = () => {
  return (
    <nav>
        <div className='navbar flex bg-[#FF5DA2] text-white p-4 justify-between items-center mx-auto w-11/12 my-2 rounded-lg'>
            <h1 className='font-bold text-purple-800 text-xl'>SafeKey</h1>
            <ul className='flex justify-between items-center gap-2'>
                <li className='hover:cursor-pointer hover:font-bold hover:text-purple-800 hover:transition-all hover:duration-300'>Home</li>
                <li className='hover:cursor-pointer hover:font-bold hover:text-purple-800 hover:transition-all hover:duration-300'>About</li>
                <li className='hover:cursor-pointer hover:font-bold hover:text-purple-800 hover:transition-all hover:duration-300'>Contact</li>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar
