import React from 'react'
import {
  Footer,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
} from "flowbite-react";
import { BsDribbble, BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";

function CounterFooter() {
  return (
    <div>
      <Footer container className='bg-red-400 text-white'>
      <div className="w-full">
        <div className="grid w-full justify-between sm:flex sm:justify-between md:flex md:grid-cols-1">
          <div>
            <FooterBrand
              href="https://flowbite.com"
              src="https://i.pinimg.com/originals/14/bd/f7/14bdf7aa1794bc0a9965bbff73deefe2.gif"
              alt="Flowbite Logo"
              name="Cpunter App"
            />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6">
            <div >
              <FooterTitle className='text-white' title="about" />
              <FooterLinkGroup col className='text-white' >
                <FooterLink href="#">Counter APP</FooterLink>
                <FooterLink href="#">Tailwind CSS</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle className='text-white' title="Follow us" />
              <FooterLinkGroup col className='text-white'>
                <FooterLink href="#">Github</FooterLink>
                <FooterLink href="#">Discord</FooterLink>
              </FooterLinkGroup>
            </div>
            <div>
              <FooterTitle className='text-white' title="Legal" />
              <FooterLinkGroup col className='text-white'>
                <FooterLink href="#">Privacy Policy</FooterLink>
                <FooterLink href="#">Terms &amp; Conditions</FooterLink>
              </FooterLinkGroup>
            </div>
          </div>
        </div>
        <FooterDivider />
        <div className="w-full sm:flex sm:items-center sm:justify-between">
          <FooterCopyright className='text-white' href="#" by="Flowbite™" year={2022} />
          <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
            <FooterIcon className='text-white' href="#" icon={BsFacebook} />
            <FooterIcon className='text-white' href="#" icon={BsInstagram} />
            <FooterIcon className='text-white' href="#" icon={BsTwitter} />
            <FooterIcon className='text-white' href="#" icon={BsGithub} />
            <FooterIcon className='text-white' href="#" icon={BsDribbble} />
          </div>
        </div>
      </div>
    </Footer>
    </div>
  )
}

export default CounterFooter