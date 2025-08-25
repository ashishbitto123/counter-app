import React from 'react'
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";


function Header() {
  return (
    <div>
      <Navbar fluid rounded className='bg-red-400 text-white'>
      <NavbarBrand  href="/">
        <img src="https://i.pinimg.com/originals/14/bd/f7/14bdf7aa1794bc0a9965bbff73deefe2.gif" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap  text-xl font-semibold ">Counter App</span>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse>
       
      </NavbarCollapse>
    </Navbar>
    </div>
  )
}

export default Header