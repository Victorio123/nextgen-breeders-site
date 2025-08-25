import React from 'react'

const cow = 'https://images.unsplash.com/photo-1545464333-9f0b5e78383d?q=80&w=1200&auto=format&fit=crop'
const chicken = 'https://images.unsplash.com/photo-1546443046-ed1ce6ffd1a9?q=80&w=1200&auto=format&fit=crop'

export default function Conferences() {
  return (
    <div className="container-xl py-16">
      <h2 className="section-title">CONFERENCES</h2>
      <p className="mt-2 text-slate-700">Stay up-to-date with the latest conferences about livestock breeding and networking opportunities.</p>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="card overflow-hidden">
          <img src={cow} alt="Conference 1" className="w-full h-52 object-cover" />
          <div className="p-4">
            <h3 className="font-semibold">Upcoming Conferences</h3>
            <p className="text-sm text-slate-600">24 & 25 September 2025</p>
            <p className="text-sm text-slate-600">Nicon Luxury Abuja</p>
            <a className="btn btn-primary mt-3" href="#">VIEW GALLERY</a>
          </div>
        </div>
        <div className="card overflow-hidden">
          <img src={chicken} alt="Conference 2" className="w-full h-52 object-cover" />
          <div className="p-4">
            <h3 className="font-semibold">Livestock Breeding Conferences</h3>
            <p className="text-sm text-slate-600">24 & 27 October 2025</p>
            <p className="text-sm text-slate-600">Lagos Nigeria</p>
            <a className="btn btn-primary mt-3" href="#">REGISTER</a>
          </div>
        </div>
      </div>
    </div>
  )
}
