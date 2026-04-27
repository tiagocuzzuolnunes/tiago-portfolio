const stack = [
    'Next.js', 'React', 'TypeScript', 'Tailwind CSS',
    'Node.js', 'PostgreSQL', 'Prisma', 'Figma',
];

const stats = [
    { value: '2+', label: 'Years experience' },
    { value: '10+', label: 'Relevant Projects delivered' },
    { value: '2', label: 'Continents worked in' },
];

export default function About() {
    return (
        <section id="about" className="w-full bg-black px-6 sm:px-12 py-24">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-6">
                    <h2 className="text-white text-[0.72rem] font-medium tracking-[0.25em] uppercase">
                        About
                    </h2>
                </div>

                {/* Top row — name + bio */}
                <div className="flex flex-col md:flex-row md:gap-24 mb-20">

                    {/* Left — photo + name + role */}
                    <div className="shrink-0 mb-12 md:mb-0 flex flex-col gap-8">

                        {/* Square photo */}
                        <div className="relative w-48 h-48 border border-dashed border-white/20 overflow-hidden bg-white/5 flex items-center justify-center">
                            <span className="text-white/20 text-[0.6rem] tracking-[0.2em] uppercase">Photo</span>
                        </div>

                        <div>
                            <p className="text-white/30 text-[0.65rem] tracking-[0.2em] uppercase mb-5">
                                Developer
                            </p>
                            <h1 className="text-white text-[2.2rem] sm:text-[3rem] font-light tracking-[0.04em] leading-[1.1]">
                                Tiago<br />
                                <span className="italic font-semibold">Tiradentes</span>
                            </h1>
                        </div>
                    </div>

                    {/* Right — bio + contacts */}
                    <div className="flex flex-col justify-between gap-16">
                        <p className="text-white/50 text-[0.88rem] font-light leading-[1.9] tracking-[0.03em] max-w-xl">
                            Web developer focused on crafting clean, purposeful digital experiences.
                            I work across the full stack — from thoughtful interfaces to solid back-end
                            architecture — with a preference for simplicity over noise.
                            <br /><br />
                            Currently relocating to Iceland, I've built products for startups and clients who care about the details.
                        </p>

                        <div className="flex flex-col gap-8">
                            <div className="w-8 h-px bg-white/15" />
                            <div className="flex gap-10">
                                <a
                                    href="mailto:tiagocuzzuolnunes@gmail.com"
                                    className="text-white/35 text-[0.7rem] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-white"
                                >
                                    Email
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/tiago-tiradentes"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/35 text-[0.7rem] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-white"
                                >
                                    LinkedIn
                                </a>
                                <a
                                    href="https://github.com/tiagocuzzuolnunes"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/35 text-[0.7rem] tracking-[0.18em] uppercase transition-colors duration-300 hover:text-white"
                                >
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats row */}
                <div className="flex flex-col sm:flex-row gap-10 sm:gap-0 border-t border-white/10 pt-12 mb-20">
                    {stats.map((s, i) => (
                        <div
                            key={s.label}
                            className={`flex-1 ${i !== 0 ? 'sm:border-l sm:border-white/10 sm:pl-12' : ''}`}
                        >
                            <p className="text-white text-[2rem] font-light tracking-[-0.02em] mb-1">
                                {s.value}
                            </p>
                            <p className="text-white/30 text-[0.65rem] tracking-[0.2em] uppercase">
                                {s.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Stack */}
                <div className="border-t border-white/10 pt-12">
                    <p className="text-white/30 text-[0.65rem] tracking-[0.2em] uppercase mb-8">
                        Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {stack.map((tech) => (
                            <span
                                key={tech}
                                className="text-white/50 text-[0.7rem] tracking-[0.12em] uppercase border border-white/10 px-3 py-1.5 hover:border-white/25 hover:text-white/70 transition-colors duration-300"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
