'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

interface FinalMessageCardProps {
    message: string;
    show: boolean;
    isHappyEnding: boolean;
    onDismiss: () => void;
}

export default function FinalMessageCard({ message, show, isHappyEnding, onDismiss }: FinalMessageCardProps) {
    // Auto-dismiss after 4 seconds
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                onDismiss();
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [show, onDismiss]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
                    onClick={onDismiss}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: -20 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className={`
              relative max-w-sm w-full p-8 rounded-2xl text-center
              ${isHappyEnding ? 'bg-rose-900' : 'bg-slate-800'}
              border border-white/10
            `}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Simple heart */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: 'spring' }}
                            className={`text-4xl mb-6 ${isHappyEnding ? 'text-rose-300' : 'text-slate-400'}`}
                        >
                            ♥
                        </motion.div>

                        {/* Message */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl text-white font-light leading-relaxed"
                            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                        >
                            {message}
                        </motion.p>

                        {/* Tap to continue hint */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                            className="mt-6 text-white/30 text-xs"
                            style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                        >
                            tap to continue
                        </motion.p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
