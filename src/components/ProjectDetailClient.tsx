"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ProjectItem } from "@/data/items";
import { useSmoothScroll } from "@/context/SmoothScrollContext";

export default function ProjectDetailClient({ project }: { project: ProjectItem }) {
  const router = useRouter();
  const lenis = useSmoothScroll();

  React.useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [lenis]);

  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    // Immediately reset cursor to default state
    const dot = document.getElementById("cursor-dot");
    const outline = document.getElementById("cursor-outline");
    const hoverText = document.getElementById("cursor-text");
    
    if (dot) {
      dot.classList.remove("scale-150");
    }
    if (outline) {
      outline.classList.remove("scale-150", "bg-white", "mix-blend-difference");
    }
    if (hoverText) {
      hoverText.classList.add("opacity-0");
      hoverText.classList.remove("opacity-100");
    }
    
    // Trigger page transition
    window.dispatchEvent(new CustomEvent('pageTransitionStart'));
    
    // Navigate after a short delay without resetting scroll to top
    setTimeout(() => {
      router.push("/", { scroll: false });
    }, 450);
  };

  return (
    <main className="min-h-screen bg-[#111111] text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-8 z-50 flex justify-between items-center">
        <Link href="/" onClick={handleBackClick} className="text-xl md:cursor-none font-bold tracking-tighter hover:opacity-70 transition-opacity">
          Back
        </Link>
        <span className="text-xs md:text-sm tracking-widest uppercase opacity-50">Project Detail</span>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image 
            src={project.image} 
            alt={project.title} 
            fill 
            className="object-cover opacity-60"
            priority
          />
        </motion.div>
        
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-20 bg-linear-to-t from-[#111111] to-transparent">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-9xl font-bold tracking-tighter uppercase wrap-break-word"
          >
            {project.title}
          </motion.h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="px-5 md:px-20 py-10 md:py-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Left Col: Info */}
        <div className="md:col-span-8 space-y-8 md:space-y-12">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xs md:text-sm uppercase tracking-widest opacity-40 mb-4 md:mb-6 font-medium">Description</h2>
            <p className="text-xl md:text-3xl leading-relaxed font-light opacity-90">
              {project.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-3 md:gap-4 pt-4 md:pt-8"
          >
            {[project.li1, project.li2, project.li3, project.li4].filter(Boolean).map((tech, idx) => (
              <span key={idx} className="px-4 py-1.5 md:px-6 md:py-2 border border-white/10 rounded-full text-xs md:text-sm font-mono opacity-60">
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right Col: Links */}
        <div className="md:col-span-4 space-y-8 md:space-y-12">
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-sm"
          >
            <h3 className="text-xs md:text-sm uppercase tracking-widest opacity-40 mb-6 md:mb-8 font-medium italic">Project Links</h3>
            
            <div className="flex flex-col gap-4">
              {project.preview !== "#" && (
                <a 
                  href={project.preview} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 md:cursor-none bg-white text-black rounded-xl hover:bg-opacity-90 transition-all shadow-lg active:scale-95 duration-200"
                >
                  <span className="font-bold text-sm md:text-base">Live Preview</span>
                  <span className="group-hover:translate-x-1 transition-transform">↗</span>
                </a>
              )}
              
              {project.link !== "#" && (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-4 md:cursor-none border border-white/20 rounded-xl hover:bg-white/10 transition-all font-medium active:scale-95 duration-200"
                >
                  <span className="text-sm md:text-base">Source Code</span>
                  <span className="group-hover:translate-x-1 transition-transform opacity-50">↗</span>
                </a>
              )}

              {project.preview === "#" && project.link === "#" ? (
                <div className="p-4 rounded-xl border border-white/10 bg-white/[0.03] space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                    <span className="text-xs uppercase tracking-widest font-semibold text-white/80">
                      Confidential Client Project
                    </span>
                  </div>
                  <p className="text-xs md:text-sm leading-relaxed text-white/50">
                    Due to client confidentiality agreements, the live URL and source repository are private. Architecture and demo walkthroughs are available upon request.
                  </p>
                </div>
              ) : (
                <>
                  {project.link === "#" && (
                    <p className="text-xs text-white/40 pt-1">
                      Source repository is private under client NDA.
                    </p>
                  )}
                  {project.preview === "#" && (
                    <p className="text-xs text-white/40 pt-1">
                      Live deployment is restricted to internal / client access.
                    </p>
                  )}
                </>
              )}
            </div>
          </motion.div>

          {/* Credits or more info if needed */}
          <motion.div
             initial={{ x: 40, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.6 }}
             className="opacity-40 text-xs md:text-sm italic"
          >
            * This project was designed and developed with focus on clean UI and smooth user experience.
          </motion.div>
        </div>
      </section>

      {/* Footer / Next Project Link */}
      <section className="px-5 md:px-20 py-20 md:py-40 border-t md:cursor-none border-white/10 text-center">
        <Link 
          href="/"
          onClick={handleBackClick}
          className="group inline-block md:cursor-none"
        >
          <span className="text-xs md:text-sm uppercase tracking-[0.4em] opacity-40 mb-4 block">Close Project</span>
          <h2 className="text-3xl md:text-6xl font-bold tracking-tighter uppercase transition-opacity group-hover:opacity-60">
            Back to Home ✱
          </h2>
        </Link>
      </section>
    </main>
  );
}
