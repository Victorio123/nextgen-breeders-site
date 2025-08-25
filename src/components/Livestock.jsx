import React from 'react'

const animals = [
  { name: 'Pig', img: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?q=80&w=800&auto=format&fit=crop' },
  { name: 'Chicken', img: 'https://images.unsplash.com/photo-1546443046-ed1ce6ffd1a9?q=80&w=800&auto=format&fit=crop' },
  { name: 'Rabbits', img: 'https://images.unsplash.com/photo-1604908813110-5c9d90a2d9a1?q=80&w=800&auto=format&fit=crop' },
  { name: 'Goat', img: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?q=80&w=800&auto=format&fit=crop' },
]

export default function Livestock() {
  return (
    <div className="container-xl py-16">
      <h2 className="section-title">LIVESTOCK BREEDING</h2>
      <p className="mt-2 text-slate-700 max-w-3xl">
        Learn about the various aspects of livestock breeding and its significance in the industry.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
        {animals.map((a) => (
          <div key={a.name} className="card overflow-hidden text-center">
            <img src={a.img} alt={a.name} className="w-full h-40 object-cover" />
            <div className="p-3 font-medium">{a.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
