"use client"

import { useState } from "react"

export default function Home() {
  const [open, setOpen] = useState(false)
  const [activeImage, setActiveImage] = useState<number | null>(null)

  const images = Array.from({ length: 35 })

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">

      {/* Navbar */}
      <nav className="bg-black text-white px-8 py-5 flex justify-between items-center">

        <div className="flex items-center gap-4">

          <img
            src="/logo.png"
            alt="Logo"
            className="w-14 h-14 object-contain"
          />

          <h1 className="text-2xl font-bold">
            LJ Group Solutions
          </h1>

        </div>

        <div className="flex gap-6 text-sm md:text-base">

          <button
            onClick={() => setOpen(true)}
            className="hover:text-gray-300"
          >
            Projects
          </button>

          <a href="#services" className="hover:text-gray-300">
            Services
          </a>

          <a href="#about" className="hover:text-gray-300">
            About Us
          </a>

          <a href="#contact" className="hover:text-gray-300">
            Contact
          </a>

        </div>

      </nav>

      {/* Hero */}
      <section className="bg-gray-900 text-white text-center py-24 px-6">

        <h2 className="text-5xl font-bold mb-6">
          Professional Construction Services
        </h2>

        <p className="text-xl max-w-3xl mx-auto">
          We provide high-quality construction services including ceilings,
          partition walls, and general building works across residential and commercial projects.
        </p>

      </section>

      {/* Services */}
      <section id="services" className="py-20 px-8 max-w-6xl mx-auto">

        <h3 className="text-4xl font-bold text-center mb-14">
          Our Services
        </h3>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-2xl font-bold mb-4">Construction Works</h4>
            <p>General construction services carried out by experienced professionals.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-2xl font-bold mb-4">Ceiling Systems</h4>
            <p>Suspended ceilings and modern ceiling installations.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-2xl font-bold mb-4">Partition Walls</h4>
            <p>Strong and precise partition wall systems for all property types.</p>
          </div>

        </div>

      </section>

      {/* ABOUT US */}
      <section id="about" className="py-20 px-8 max-w-4xl mx-auto text-center">

        <h3 className="text-4xl font-bold mb-6">
          About Us
        </h3>

        <p className="text-lg text-gray-700">
          LJ Group Solutions has been operating in the construction industry for many years and is supported by a highly skilled and experienced team delivering reliable, high-quality construction services across London and surrounding areas.
        </p>

      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 text-center bg-gray-100">

        <h3 className="text-4xl font-bold mb-6">Contact Us</h3>

        <p className="text-lg mb-2">
          Email: info.ljgroupsolutions@gmail.com
        </p>

        <p className="text-lg mb-8">
          Phone: +44 7440 157606
        </p>

        <a
          href="https://wa.me/447440157606"
          target="_blank"
          className="bg-green-600 text-white px-8 py-4 rounded-xl text-lg hover:bg-green-700 inline-block"
        >
          Request a Quote on WhatsApp
        </a>

      </section>

      {/* PROJECTS MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 p-6 overflow-auto">

          <button
            onClick={() => {
              setOpen(false)
              setActiveImage(null)
            }}
            className="text-white text-2xl mb-6"
          >
            ✕ Close
          </button>

          <div className="grid md:grid-cols-3 gap-6">

            {images.map((_, index) => (
              <img
                key={index}
                src={`/projects/project${index + 1}.jpg`}
                onClick={() => setActiveImage(index + 1)}
                className="w-full h-64 object-cover rounded-xl cursor-pointer hover:scale-105 transition"
              />
            ))}

          </div>

          {activeImage && (
            <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50">

              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-5 right-5 text-white text-3xl"
              >
                ✕
              </button>

              <img
                src={`/projects/project${activeImage}.jpg`}
                className="max-w-full max-h-full rounded-xl"
              />

            </div>
          )}

        </div>
      )}

    </main>
  )
}