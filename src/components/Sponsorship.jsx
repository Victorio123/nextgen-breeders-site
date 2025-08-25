import React from "react";

const Sponsorship = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-20 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">Sponsorship</h2>
        <p className="text-lg text-gray-600 mb-10 max-w-3xl mx-auto">
          Be a part of the future of livestock breeding by sponsoring{" "}
          <span className="font-semibold">NextGen Breeders Alliance</span>.  
          Your sponsorship directly supports innovation, training, and research 
          in modern livestock farming and feed formulation. By partnering with us, 
          you gain visibility, impact, and the opportunity to shape the next 
          generation of breeders worldwide.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Business partnership handshake"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
          <img
            src="https://images.unsplash.com/photo-1559526324-593bc073d938?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Invest in the future"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
        </div>

        <a
          href="#contact"
          className="inline-block px-8 py-4 bg-green-600 text-white rounded-lg shadow-lg text-lg font-semibold hover:bg-green-700 transition"
        >
          Contact Us to Sponsor
        </a>
      </div>
    </section>
  );
};

export default Sponsorship;
