"use client";

import Image from "next/image";
import Link from "next/link";

export default function Projects() {
  return (
    <main className="font-sans bg-white min-h-screen">
      {/* Navbar for Projects Page */}
      <nav className="fixed top-0 w-full z-[9999] bg-white flex justify-between items-center px-6 py-5 shadow-md border-b">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" alt="logo" width={55} height={55} />
          <h1 className="font-black text-[#071133] text-3xl md:text-4xl tracking-[-2px]">
            LJ GROUP SOLUTIONS
          </h1>
        </div>

        <div className="hidden md:flex gap-8 font-semibold text-[#071133]">
          <Link href="/" className="hover:text-[#25D366] transition">Home</Link>
        </div>
      </nav>

      {/* Projects Content */}
      <div className="pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl font-black text-center text-[#071133] mb-6 tracking-tight">
            Our Projects
          </h1>
          <p className="text-center text-gray-600 text-2xl mb-16">
            34 Completed Projects in London
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 34 }, (_, i) => i + 1).map((num) => (
              <div key={num} className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image 
                    src={`/projects/project${num}.jpg`} 
                    alt={`Project ${num}`} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-[#071133] text-xl">Project {num}</h3>
                  <p className="text-gray-500">London, UK</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}