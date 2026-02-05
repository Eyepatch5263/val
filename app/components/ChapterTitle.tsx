'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface ChapterTitleProps {
    chapter?: string;
    title?: string;
    image?: string;
    show: boolean;
}

export default function ChapterTitle({ chapter, title, image, show }: ChapterTitleProps) {
    if (!show || !chapter || !title) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-center mb-2"
            >
                {/* Chapter Image - Mobile Friendly */}
                {image && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="mb-3 flex justify-center"
                    >
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-lg ring-2 ring-white/20">
                            <Image
                                src={image}
                                alt={title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 640px) 80px, 96px"
                            />
                            {/* Soft glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>
                    </motion.div>
                )}

                <span
                    className="text-xs uppercase tracking-widest text-rose-300/60"
                    style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                >
                    {chapter}
                </span>
                <h2
                    className="text-lg sm:text-xl text-white/90 font-light mt-1"
                    style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif" }}
                >
                    {title}
                </h2>
            </motion.div>
        </AnimatePresence>
    );
}
