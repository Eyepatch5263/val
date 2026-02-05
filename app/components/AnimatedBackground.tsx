'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

type BackgroundType = 'evening' | 'cafe' | 'stars' | 'rain' | 'lights' | 'celebration' | 'memory';

interface AnimatedBackgroundProps {
    type: BackgroundType;
    emotionalProgression?: number;
}

// Seeded random for consistent SSR/CSR values
const seededRandom = (seed: number) => {
    const x = Math.sin(seed * 9999) * 10000;
    return x - Math.floor(x);
};

// Simple floating hearts - minimal
const FloatingHearts = ({ count = 8 }: { count?: number }) => {
    const hearts = Array.from({ length: count }, (_, i) => ({
        id: i,
        x: seededRandom(100 + i * 1) * 100,
        delay: seededRandom(100 + i * 2) * 8,
        duration: 12 + seededRandom(100 + i * 3) * 8,
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute text-rose-300/20 text-2xl"
                    style={{ left: `${heart.x}%` }}
                    initial={{ y: '100vh', opacity: 0 }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, 0.3, 0],
                    }}
                    transition={{
                        duration: heart.duration,
                        delay: heart.delay,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                >
                    ♥
                </motion.div>
            ))}
        </div>
    );
};

// Minimal background colors - solid, no gradients
const backgroundColors: Record<BackgroundType, string> = {
    evening: 'bg-slate-900',
    cafe: 'bg-amber-950',
    stars: 'bg-slate-950',
    rain: 'bg-slate-800',
    lights: 'bg-indigo-950',
    celebration: 'bg-rose-900',
    memory: 'bg-slate-700',
};

export default function AnimatedBackground({ type }: AnimatedBackgroundProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className={`fixed inset-0 -z-10 ${backgroundColors[type]}`} />;
    }

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={type}
                className={`fixed inset-0 -z-10 ${backgroundColors[type]}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
            >
                {/* Subtle floating hearts for romantic feel */}
                <FloatingHearts count={6} />
            </motion.div>
        </AnimatePresence>
    );
}
