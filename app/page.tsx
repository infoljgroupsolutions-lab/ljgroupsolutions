"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const whatsappLink =
    "https://wa.me/447440157606?text=Hi%20LJ%20Group%20Solutions,%20I%20would%20like%20a%20quote%20for%20a%20project.";

  return (
    <main className="font-sans bg-white">

      {/* NAVBAR - Clean */}
      <nav className="fixed top-0 w-full z-[9999] bg-white flex justify-between items-center px-6 py-5 shadow-md border-b">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" alt="logo" width={50} height={50} />
          <h1 className="font-black text-[#071133] text-2xl md:text-4xl tracking-[-1px]">
            LJ GROUP SOLUTIONS
          </h1>
        </div>

        {/* Menu */}
        <div className="flex gap-4 md:gap-9 font-semibold text-[#071133] text-sm md:text-lg overflow-x-auto whitespace-nowrap py-1">
          <a href="#services" className="hover:text-[#25D366] transition">Services</a>
          <Link href="/projects" className="hover:text-[#25D366] transition">Projects</Link>
          <a href="#about" className="hover:text-[#25D366] transition">About</a>
          <a href="#contact" className="hover:text-[#25D366] transition">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-44 pb-28 px-6 text-center bg-gradient-to-b from-white to-gray-50">
        <h1 className="text-5xl md:text-7xl font-black text-[#071133] leading-tight tracking-tight">
          Construction &amp; Drylining<br />Specialists
        </h1>

        <p className="mt-8 text-gray-800 text-xl md:text-3xl max-w-5xl mx-auto leading-relaxed font-semibold">
          Delivering high-end construction, drylining, partitions, ceilings, and interior systems across London.
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          className="inline-block mt-12 bg-[#25D366] hover:bg-[#20ba5a] text-white px-12 py-6 rounded-full font-bold text-xl md:text-2xl shadow-xl hover:scale-105 transition-all"
        >
          Request a Quote
        </a>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="p-12 md:p-14 bg-[#071133] text-white rounded-3xl shadow-2xl mb-16">
            <h3 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              Construction & Interior Specialists
            </h3>
            <p className="text-gray-100 text-lg md:text-2xl leading-relaxed font-medium">
              We deliver complete construction solutions from structural works to high-end drylining systems across commercial and residential projects.
            </p>
          </div>

          <h2 className="text-5xl md:text-6xl font-black text-center text-[#071133] mb-16 tracking-tight">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 md:p-10 border-2 border-gray-100 rounded-3xl hover:border-[#25D366] hover:shadow-2xl transition-all group">
              <h3 className="font-black text-[#071133] text-2xl md:text-3xl mb-4">Construction & Refurbishment</h3>
              <p className="text-gray-700 text-[17px] leading-relaxed">Full-scale building and renovation works tailored to modern standards with exceptional quality.</p>
            </div>

            <div className="p-8 md:p-10 border-2 border-gray-100 rounded-3xl hover:border-[#25D366] hover:shadow-2xl transition-all group">
              <h3 className="font-black text-[#071133] text-2xl md:text-3xl mb-4">Metal Stud Partitions</h3>
              <p className="text-gray-700 text-[17px] leading-relaxed">Precision-built internal wall systems for commercial and residential layouts.</p>
            </div>

            <div className="p-8 md:p-10 border-2 border-gray-100 rounded-3xl hover:border-[#25D366] hover:shadow-2xl transition-all group">
              <h3 className="font-black text-[#071133] text-2xl md:text-3xl mb-4">Suspended Ceilings</h3>
              <p className="text-gray-700 text-[17px] leading-relaxed">High-quality ceiling systems designed for modern interiors and commercial spaces.</p>
            </div>

            <div className="p-8 md:p-10 border-2 border-gray-100 rounded-3xl hover:border-[#25D366] hover:shadow-2xl transition-all group">
              <h3 className="font-black text-[#071133] text-2xl md:text-3xl mb-4">Drylining Systems</h3>
              <p className="text-gray-700 text-[17px] leading-relaxed">Fire-rated smooth wall systems with premium finish and superior sound insulation.</p>
            </div>

            <div className="p-8 md:p-10 border-2 border-gray-100 rounded-3xl hover:border-[#25D366] hover:shadow-2xl transition-all group">
              <h3 className="font-black text-[#071133] text-2xl md:text-3xl mb-4">Tape & Jointing</h3>
              <p className="text-gray-700 text-[17px] leading-relaxed">Seamless finishing for high-end wall quality and flawless surface preparation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-28 px-6 bg-gray-50 text-center">
        <h2 className="text-5xl md:text-6xl font-black text-[#071133] mb-10 tracking-tight">About Us</h2>
        <p className="max-w-4xl mx-auto text-gray-800 text-xl md:text-2xl leading-relaxed font-semibold">
          LJ GROUP SOLUTIONS provides professional construction, refurbishment, 
          drylining, ceilings, partitions, decorating, and interior solutions 
          across residential and commercial projects in London. 
          With years of expertise and a strong commitment to quality, we deliver 
          reliable and high-standard workmanship on every project.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 px-6 bg-[#071133] text-white text-center">
        <h2 className="text-5xl md:text-6xl font-black mb-12 tracking-tight">Contact Us</h2>

        <a href="tel:+447440157606" className="block text-2xl md:text-3xl mb-6 font-semibold">📞 +44 7440 157606</a>
        <a href="mailto:info@ljgroupsolutions.com" className="block text-2xl md:text-3xl mb-12 font-semibold">✉️ info@ljgroupsolutions.com</a>

        <a
          href={whatsappLink}
          target="_blank"
          className="inline-block bg-[#25D366] hover:bg-[#20ba5a] text-white px-12 py-6 rounded-full font-bold text-xl md:text-2xl transition-all hover:scale-105"
        >
          WhatsApp Us
        </a>
      </section>

    </main>
  );
}