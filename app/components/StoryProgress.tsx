'use client';

import { motion } from 'framer-motion';

interface StoryProgressProps {
    current: number;
    total: number;
}

export default function StoryProgress({ current, total }: StoryProgressProps) {
    const progress = Math.min((current / total) * 100, 100);

    return (
        <div className="px-6">
            <div className="w-full h-0.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-rose-400/60 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                />
            </div>
        </div>
    );
}
