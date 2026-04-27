import EarthScene from '@/components/EarthScene';
import About from '@/components/About';
import Projects from '@/components/Projects';
import BackToTop from '@/components/BackToTop';

export default function Home() {
  return (
    <>
    <main className="relative w-full h-screen  bg-black">
      <EarthScene />

      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 flex justify-between items-center px-6 sm:px-12 py-5 sm:py-7 z-10">
        <span className="text-white text-[0.85rem] font-medium tracking-[0.15em] uppercase pointer-events-none">
          <span className="sm:hidden">Tiago</span>
          <span className="hidden sm:inline">Tiago Tiradentes</span>
        </span>
        <ul className="flex gap-10 list-none">
          <li>
            <a
              href="#about"
              className="text-white/60 no-underline text-[0.78rem] font-normal tracking-[0.12em] uppercase transition-colors duration-300 hover:text-white"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="text-white/60 no-underline text-[0.78rem] font-normal tracking-[0.12em] uppercase transition-colors duration-300 hover:text-white"
            >
              Projects
            </a>
          </li>
        </ul>
      </nav>

      {/* Top overlay */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] sm:w-auto text-white text-[1.2rem] sm:text-[1.8rem] font-light tracking-[0.06em] sm:tracking-[0.08em] text-center pointer-events-none [text-shadow:0_0_40px_rgba(0,0,0,0.6)]">
        In a <span className="italic font-semibold">world</span> of possibilities,
      </div>

      {/* Middle overlay */}
      <div className="absolute w-[85%] sm:w-[90%] bottom-[16%] left-1/2 -translate-x-1/2 translate-y-1/2 text-white text-[1.2rem] sm:text-[1.8rem] font-light tracking-[0.06em] sm:tracking-[0.08em] text-center pointer-events-none [text-shadow:0_0_40px_rgba(0,0,0,0.6)]">
        your company needs <span className="italic font-semibold">the best</span> in web development
      </div>

      {/* Bottom overlay */}
      <div className="absolute bottom-8 sm:bottom-[60px] left-1/2 -translate-x-1/2 text-white/45 text-[0.65rem] sm:text-[0.72rem] font-light tracking-[0.2em] uppercase text-center pointer-events-none whitespace-nowrap">
        Scroll to explore
      </div>
    </main>
    <div className='block'>
      <Projects />
      <About />
    </div>
    <BackToTop />
      </>
  );
}
