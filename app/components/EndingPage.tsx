'use client';

import { motion } from 'framer-motion';

interface EndingPageProps {
    show: boolean;
    isHappyEnding: boolean;
    onRestart: () => void;
}

export default function EndingPage({ show, isHappyEnding, onRestart }: EndingPageProps) {
    if (!show) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center p-8 ${isHappyEnding ? 'bg-rose-950' : 'bg-slate-900'
                }`}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-center max-w-sm"
            >
                {/* Heart symbol */}
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`text-6xl mb-8 ${isHappyEnding ? 'text-rose-300' : 'text-slate-500'}`}
                >
                    ♥
                </motion.div>

                {isHappyEnding ? (
                    <>
                        {/* Happy ending content */}
                        <h1
                            className="text-3xl font-light text-white mb-4"
                            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                        >
                            You said yes
                        </h1>
                        <p
                            className="text-lg text-rose-200/80 mb-6 leading-relaxed"
                            style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                        >
                            And that means the world to me.
                        </p>
                        <p
                            className="text-base text-rose-200/60 mb-8"
                            style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                        >
                            This is just the beginning of our story. Every moment with you is a gift I'll treasure forever.
                        </p>
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            className="mx-auto mb-8 w-16 h-px bg-rose-400/40"
                        />
                        <p
                            className="text-sm text-rose-300/70 italic mb-10"
                            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                        >
                            "I love you, today and always."
                        </p>
                    </>
                ) : (
                    <>
                        {/* Not-so-happy ending content */}
                        <h1
                            className="text-3xl font-light text-white mb-4"
                            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                        >
                            Maybe next time
                        </h1>
                        <p
                            className="text-lg text-slate-300/80 mb-6 leading-relaxed"
                            style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                        >
                            That's okay. Some stories take time.
                        </p>
                        <p
                            className="text-base text-slate-300/60 mb-8"
                            style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                        >
                            I'll wait. Because some things are worth waiting for. When you're ready, I'll be here.
                        </p>
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            className="mx-auto mb-8 w-16 h-px bg-slate-500/40"
                        />
                        <p
                            className="text-sm text-slate-400/70 italic mb-10"
                            style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                        >
                            "Until we meet again..."
                        </p>
                    </>
                )}

                {/* Restart button */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onRestart}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${isHappyEnding
                            ? 'bg-rose-500/20 text-rose-200 hover:bg-rose-500/30'
                            : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700/70'
                        }`}
                    style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                >
                    Start Again
                </motion.button>
            </motion.div>
        </motion.div>
    );
}
