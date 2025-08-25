import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-6 lg:px-20 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h2>
        <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
          Get in touch with us today for consultancy, livestock feed formulation, breeding, animal healthcare
          and strategic partnerships. We’d love to hear from you and explore how 
          we can build the future of livestock breeding together.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Teamwork"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
          <img
            src="https://images.unsplash.com/photo-1569163139599-0f4517e36f51?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Contact us"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />
        </div>

        <p className="text-lg font-medium text-gray-700 mb-6">
          📧 Email us at:{" "}
          <a
            href="mailto:nextgenbreedersalliance@gmail.com"
            className="text-green-600 font-semibold hover:underline"
          >
            nextgen@gmail.com
          </a>
        </p>

        <a
          href="#"
          className="inline-block px-8 py-4 bg-green-600 text-white rounded-lg shadow-lg text-lg font-semibold hover:bg-green-700 transition"
        >
          Register Now
        </a>
      </div>
    </section>
  );
};

export default Contact;
