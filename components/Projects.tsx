'use client';

import { useState } from 'react';
import Image from 'next/image';

const projectsData = [
    {
        id: 1,
        name: 'Virkum Website',
        description: 'Corporate website for Virkum, Icelandic tech company',
        tags: ['Next.js', 'Tailwind', 'TypeScript'],
        link: 'https://virkum.is',
        year: '2025-6',
        image: '/VirkumWebsite.png', // replace with '/images/virkum.png' when ready
    },
    {
        id: 2,
        name: 'Virkum Draft',
        description: "Virkum's ready to use solution for travel agencies",
        tags: ['Next.js', 'TypeScript', 'Figma'],
        link: 'https://draft.virkum.is',
        year: '2025-6',
        image: '/virkumdraft.png',
    },
    {
        id: 3,
        name: 'Vegvísa Dashboards',
        description: 'Icelandic edtech company, showcasing legal requirements for schools management',
        tags: ['Next.js', 'TypeScript', 'GCP'],
        link: 'https://vegvisa.is',
        year: '2025-6',
        image: '/vegvisa.png',
    },
    {
        id: 4,
        name: 'Fasteignafélagið Website',
        description: 'Company specializing in home co-ownership, facilitating buying homes in Iceland',
        tags: ['Next.js', 'TypeScript', 'Tailwind'],
        link: 'https://fasteignafelagid.is',
        year: '2025-6',
        image: '/Fasteignafilad.png',
    },
    {
        id: 5,
        name: 'Lotus Operations Website',
        description: 'Website to register and track operations in one of the greatets car rentals in Iceland',
        tags: ['Next.js', 'TypeScript', 'Tailwind'],
        link: 'https://lotuscarrental.is',
        year: '2026',
        image: '/lotus.png',
    },
    {
        id: 6,
        name: 'Gæðaendurskoðun App',
        description: 'Mobile app in React Native for companies insert receipts and comply with icelandic law',
        tags: ['React Native', 'TypeScript', 'Expo'],
        link: 'https://endurskodandi.is',
        year: '2026',
        image: '/mobileapp.png',
    },
    {
        id: 7,
        name: 'Malbikstöðin Internal Systems',
        description: 'System to track down working hours of employees in of the top 3 asphalt companies in Iceland',
        tags: ['Next.js', 'TypeScript', 'Figma'],
        link: 'https://bik.is',
        year: '2026',
        image: '/malbikstodin.png',
    },
    
];

export default function Projects() {
    const [hovered, setHovered] = useState<number | null>(null);

    return (
        <section id="projects" className="w-full bg-black px-6 sm:px-12 py-24">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-6">
                    <h2 className="text-white text-[0.72rem] font-medium tracking-[0.25em] uppercase">
                        Selected Work
                    </h2>
                    <span className="text-white/30 text-[0.72rem] tracking-[0.15em] uppercase">
                        {projectsData.length} Projects
                    </span>
                </div>

                {/* Mobile: list rows / Desktop: 2-col grid */}
                <div className="flex flex-col md:grid md:grid-cols-2 md:gap-x-8">
                    {projectsData.map((p) => (
                        <a
                            key={p.id}
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group border-b border-white/10 py-6 flex flex-row md:flex-col gap-4 md:gap-0"
                            onMouseEnter={() => setHovered(p.id)}
                            onMouseLeave={() => setHovered(null)}
                        >
                            {/* Image */}
                            <div className="relative shrink-0 w-20 h-14 md:w-full md:h-auto md:aspect-[16/7] bg-white/5 border border-white/10 overflow-hidden group-hover:border-white/20 transition-colors duration-300">
                                {p.image ? (
                                    <Image
                                        src={p.image}
                                        alt={p.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-white/10 text-[0.55rem] tracking-[0.15em] uppercase hidden md:block">
                                            Image coming soon
                                        </span>
                                    </div>
                                )}

                                {/* Hover overlay — desktop only */}
                                <div className={`absolute inset-0 bg-black/40 hidden md:flex items-center justify-center transition-opacity duration-300 ${hovered === p.id ? 'opacity-100' : 'opacity-0'}`}>
                                    <span className="text-white text-[0.65rem] tracking-[0.2em] uppercase border border-white/40 px-3 py-1.5">
                                        Visit →
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="flex flex-col justify-center gap-1.5 md:pt-4">
                                <div className="flex items-baseline justify-between gap-4">
                                    <p className={`text-[1rem] md:text-[1.1rem] font-light tracking-[-0.01em] transition-colors duration-300 ${hovered === p.id ? 'text-white' : 'text-white/70'}`}>
                                        {p.name}
                                    </p>
                                    <span className="text-white/20 text-[0.65rem] tracking-[0.1em] shrink-0">
                                        {p.year}
                                    </span>
                                </div>
                                <p className="text-white/40 text-[0.75rem] font-light leading-relaxed line-clamp-2">
                                    {p.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5 mt-1">
                                    {p.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-white/25 text-[0.6rem] tracking-[0.12em] uppercase border border-white/10 px-1.5 py-0.5"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
