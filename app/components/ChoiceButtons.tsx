'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Choice } from '../data/types';

interface ChoiceButtonsProps {
    choices: Choice[];
    onChoice: (choice: Choice) => void;
}

export default function ChoiceButtons({ choices, onChoice }: ChoiceButtonsProps) {
    const yesChoice = choices.find(c => c.isYes);
    const noChoice = choices.find(c => c.isNo);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col gap-3 w-full max-w-xs mx-auto px-4"
            >
                {/* Yes button - primary */}
                {yesChoice && (
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onChoice(yesChoice)}
                        className="w-full py-3 px-6 rounded-full bg-rose-500 text-white font-medium transition-colors duration-200 hover:bg-rose-400"
                        style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                    >
                        {yesChoice.text}
                    </motion.button>
                )}

                {/* No button - secondary */}
                {noChoice && (
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onChoice(noChoice)}
                        className="w-full py-3 px-6 rounded-full bg-transparent text-white/60 font-medium border border-white/20 transition-colors duration-200 hover:bg-white/5 hover:text-white/80"
                        style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
                    >
                        {noChoice.text}
                    </motion.button>
                )}
            </motion.div>
        </AnimatePresence>
    );
}
