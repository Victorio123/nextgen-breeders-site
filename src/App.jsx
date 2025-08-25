import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Livestock from './components/Livestock'
import Sponsorship from './components/Sponsorship'
import Conferences from './components/Conferences'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-[Inter,system-ui,Arial]">
      <Navbar />
      <main className="pt-16">
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="livestock"><Livestock /></section>
        <section id="sponsorship"><Sponsorship /></section>
        <section id="conferences"><Conferences /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  )
}
