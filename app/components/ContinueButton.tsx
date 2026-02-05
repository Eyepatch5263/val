'use client';

import { motion } from 'framer-motion';

interface ContinueButtonProps {
    onClick: () => void;
    show: boolean;
    label?: string;
}

export default function ContinueButton({ onClick, show, label = 'Continue' }: ContinueButtonProps) {
    if (!show) return null;

    return (
        <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-sm font-medium border border-white/20 transition-colors duration-200 hover:bg-white/15 hover:text-white"
            style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
        >
            {label}
        </motion.button>
    );
}
