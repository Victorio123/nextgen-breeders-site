import React from 'react'

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-brand-600 text-white/90 backdrop-blur">
      <div className="container-xl flex items-center justify-between py-3">
        <div className="flex items-center gap-2 font-bold">
          <div className="w-6 h-6 rounded-full bg-white/90"></div>
          <span className="tracking-wide">NEXTGEN</span>
        </div>
        <nav className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm">
            <li><a href="#home" className="hover:text-white">HOME</a></li>
            <li><a href="#about" className="hover:text-white">ABOUT US</a></li>
            <li><a href="#livestock" className="hover:text-white">LIVESTOCK BREEDING</a></li>
            <li><a href="#conferences" className="hover:text-white">CONFERENCES</a></li>
            <li><a href="#contact" className="hover:text-white">CONTACT</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
