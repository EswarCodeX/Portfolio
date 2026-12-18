"use client";
import React from "react";

const Experience = () => {
  return (
    <section className="w-full bg-[#111111] text-[#f4f4f4] py-20 md:py-32 px-4 md:px-12 font-man">
      <div className="mx-0 sm:mx-5 md:mx-20 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
        
        {/* Left Column: Headline */}
        <div className="flex flex-col justify-start max-w-xl">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight text-[#f4f4f4]/80 hoverable">
            I architect scalable <br />
            <span className="font-serif italic font-medium text-[#f4f4f4]">real-time</span> web &amp; mobile systems.
          </h2>
        </div>

        {/* Right Column: Bio & Experience */}
        <div className="flex flex-col justify-between pt-8 lg:pt-2">
          
          {/* Bio & Tech */}
          <div className="mb-12 md:mb-16 lg:mb-24 space-y-6 md:space-y-8 max-w-xl">
            <p className="text-base sm:text-lg md:text-xl leading-relaxed opacity-90">
              Full-Stack Developer with 1.5 years of experience architecting, building, and deploying scalable web and cross-platform mobile applications—driving ~25% lower API latency, ~99% real-time uptime, and ~40% fewer deployment errors.
            </p>
            
            <p className="text-base sm:text-lg md:text-xl leading-relaxed opacity-90">
              Core stack: JavaScript, TypeScript, Python, React.js, Next.js, React Native, Expo, Node.js, Express.js, Socket.IO, Tailwind CSS, MongoDB, Redis, AWS, Docker, Docker Compose, Nginx, OAuth, Ollama, Git &amp; GitHub.
            </p>
          </div>

          {/* Experience List */}
          <div className="w-full">
            {/* List Item 1 - Current */}
            <div className="border-t border-[#333333] hover:border-white/40 cursor-none transition-colors py-6 flex justify-between items-center gap-4 text-sm sm:text-base md:text-lg font-medium group hoverable">
              <span className="w-1/3 group-hover:pl-2 transition-all duration-300">TACSS</span>
              <span className="w-1/3 text-center opacity-60 font-normal">Senior Developer - Technical</span>
              <span className="w-1/3 text-right">Mar 2026 - Present</span>
            </div>
            {/* List Item 2 */}
            <div className="border-t border-[#333333] hover:border-white/40 cursor-none transition-colors py-6 flex justify-between items-center gap-4 text-sm sm:text-base md:text-lg font-medium group hoverable">
              <span className="w-1/3 group-hover:pl-2 transition-all duration-300">Xplocode Infotech</span>
              <span className="w-1/3 text-center opacity-60 font-normal">Software Developer</span>
              <span className="w-1/3 text-right">Jun 2025 - Feb 2026</span>
            </div>
            
            {/* Divider */}
            <div className="border-t border-[#333333]" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
