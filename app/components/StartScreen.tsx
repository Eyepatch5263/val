'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface StartScreenProps {
    onStart: () => void;
    show: boolean;
}

export default function StartScreen({ onStart, show }: StartScreenProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!show) return null;

    return (
        <AnimatePresence>
            <motion.div
                key="start-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="fixed inset-0 z-50 flex flex-col items-center justify-center p-8 bg-rose-950"
            >
                {/* Main content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-center relative z-10 max-w-sm"
                >
                    {/* Simple heart */}
                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-5xl mb-8 text-rose-300"
                    >
                        ♥
                    </motion.div>

                    {/* Title */}
                    <h1
                        className="text-3xl md:text-4xl font-light text-white mb-4 tracking-wide"
                        style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                    >
                        A Story For You
                    </h1>

                    {/* Subtitle */}
                    <p
                        className="text-base text-rose-200/70 mb-12"
                        style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                    >
                        An interactive journey from my heart to yours
                    </p>

                    {/* Decorative line */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="mx-auto mb-12 w-16 h-px bg-rose-400/50"
                    />

                    {/* Start button - minimal */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={onStart}
                        className="px-8 py-3 rounded-full bg-rose-500 text-white text-sm font-medium tracking-wide transition-all duration-200 hover:bg-rose-400"
                        style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                    >
                        Begin
                    </motion.button>
                </motion.div>

                {/* Subtle decorative elements */}
                {mounted && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <motion.div
                            className="absolute top-1/4 left-1/4 w-1 h-1 bg-rose-300/20 rounded-full"
                            animate={{ opacity: [0.2, 0.5, 0.2] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute top-1/3 right-1/4 w-1 h-1 bg-rose-300/20 rounded-full"
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                        />
                        <motion.div
                            className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-rose-300/20 rounded-full"
                            animate={{ opacity: [0.2, 0.4, 0.2] }}
                            transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                        />
                    </div>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
