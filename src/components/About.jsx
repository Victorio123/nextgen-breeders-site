import React from 'react'

const cow = 'https://images.unsplash.com/photo-1545464333-9f0b5e78383d?q=80&w=1200&auto=format&fit=crop'

export default function About() {
  return (
    <div className="container-xl grid md:grid-cols-2 gap-10 items-center py-16 bg-white">
      <div>
        <h2 className="section-title mb-4">ABOUT US</h2>
        <p className="text-slate-700">
          NextGen Breeders Alliance advances high‑quality livestock improvement through
          responsible breeding, research partnerships, and training. We support members with
          evidence‑based practices, genetic record keeping, and sustainable standards that
          strengthen productivity across cattle, poultry, small ruminants, and specialty breeds.
        </p>
        <a href="#livestock" className="btn btn-primary mt-6">LEARN MORE</a>
      </div>
      <div className="card overflow-hidden">
        <img src={cow} alt="Cow grazing" className="w-full h-72 object-cover" />
      </div>
    </div>
  )
}
