'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { DialogueLine } from '../data/types';

interface DialogueBubbleProps {
    lines: DialogueLine[];
    onComplete: () => void;
    emotion?: string;
}

export default function DialogueBubble({ lines, onComplete }: DialogueBubbleProps) {
    const [mounted, setMounted] = useState(false);
    const [currentLineIndex, setCurrentLineIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const currentLine = lines[currentLineIndex];

    useEffect(() => {
        setMounted(true);
    }, []);

    // Typing animation
    useEffect(() => {
        if (!mounted || !currentLine) return;

        setIsTyping(true);
        setDisplayedText('');

        const text = currentLine.text;
        let charIndex = 0;

        const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
                setDisplayedText(text.slice(0, charIndex + 1));
                charIndex++;
            } else {
                setIsTyping(false);
                clearInterval(typeInterval);
            }
        }, 35);

        return () => clearInterval(typeInterval);
    }, [mounted, currentLine]);

    // Auto-advance
    useEffect(() => {
        if (!mounted) return;

        if (!isTyping && currentLine && displayedText === currentLine.text) {
            const timer = setTimeout(() => {
                if (currentLineIndex < lines.length - 1) {
                    setCurrentLineIndex(prev => prev + 1);
                } else {
                    setTimeout(onComplete, 800);
                }
            }, 1200);

            return () => clearTimeout(timer);
        }
    }, [mounted, isTyping, currentLine, currentLineIndex, lines.length, onComplete, displayedText]);

    // Reset on scene change
    useEffect(() => {
        if (!mounted) return;
        setCurrentLineIndex(0);
        setDisplayedText('');
        setIsTyping(false);
    }, [lines, mounted]);

    if (!mounted) {
        return (
            <div className="w-full max-w-md mx-auto px-4">
                <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
                    <p className="text-white/90 text-lg leading-relaxed">
                        {lines[0]?.text || ''}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md mx-auto px-4">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentLineIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
                >
                    <motion.p
                        className="text-white/90 text-lg leading-relaxed min-h-[28px]"
                        style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                    >
                        {displayedText}
                        {isTyping && (
                            <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ duration: 0.6, repeat: Infinity }}
                                className="inline-block w-0.5 h-5 bg-rose-400 ml-1 align-middle"
                            />
                        )}
                    </motion.p>
                </motion.div>
            </AnimatePresence>

            {/* Minimal loading dots */}
            {!isTyping && currentLineIndex < lines.length - 1 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-center mt-4 gap-1"
                >
                    {[0, 1, 2].map((i) => (
                        <motion.span
                            key={i}
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1, delay: i * 0.15, repeat: Infinity }}
                            className="w-1.5 h-1.5 bg-rose-400/50 rounded-full"
                        />
                    ))}
                </motion.div>
            )}
        </div>
    );
}
