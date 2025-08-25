import React from 'react'

const cow = 'https://images.unsplash.com/photo-1545464333-9f0b5e78383d?q=80&w=1200&auto=format&fit=crop'

export default function Hero() {
  return (
    <div className="bg-brand-600">
      <div className="container-xl grid md:grid-cols-2 gap-8 items-center py-16">
        <div className="text-white">
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
            WELCOME TO NEXTGEN BREEDERS ALLIANCE
          </h1>
          <p className="mt-4 text-white/90">
            Breeding for excellence in livestock production
          </p>
          <a href="#about" className="btn btn-light mt-6">REGISTER NOW</a>
        </div>
        <div className="card overflow-hidden p-3 bg-brand-600/0">
          <div className="rounded-xl overflow-hidden">
            <img src={cow} alt="Cow" className="w-full h-72 object-cover" />
          </div>
        </div>
      </div>
    </div>
  )
}
