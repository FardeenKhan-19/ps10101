'use client';

import { useEffect, useRef } from 'react';

export default function Background() {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#050914]">
            {/* Gradient Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-blob" />
            <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-cyan-500/10 rounded-full blur-[100px] animate-blob animation-delay-2000" />
            <div className="absolute bottom-[-10%] left-[20%] w-[45%] h-[45%] bg-indigo-600/20 rounded-full blur-[120px] animate-blob animation-delay-4000" />

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            {/* Digital Rain / Particles Effect (Simplified CSS) */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-cyan-500 to-transparent left-[10%] animate-scanline duration-[3s]" />
                <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-blue-500 to-transparent left-[30%] animate-scanline duration-[5s]" />
                <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-indigo-500 to-transparent left-[60%] animate-scanline duration-[4s]" />
                <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-cyan-500 to-transparent left-[85%] animate-scanline duration-[6s]" />
            </div>
        </div>
    );
}
