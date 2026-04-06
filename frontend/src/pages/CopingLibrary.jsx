import React, { useState } from 'react';
import { Wind, BookOpen, Anchor, PlayCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COPING_STRATEGIES = [
    {
        id: 'breathing',
        title: 'Breathing Exercises',
        icon: <Wind className="text-blue-500" size={24} />,
        color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
        description: 'Calm your nervous system using the 4-7-8 breathing technique.',
        content: (
            <div className="space-y-4">
                <p className="text-sm">The 4-7-8 breathing technique, also known as "relaxing breath," involves breathing in for 4 seconds, holding the breath for 7 seconds, and exhaling for 8 seconds.</p>
                <ol className="list-decimal list-inside space-y-2 text-sm text-[var(--text-muted)] ml-2">
                    <li>Sit right with your back straight.</li>
                    <li>Inhale quietly through your nose for <strong>4 seconds</strong>.</li>
                    <li>Hold your breath for <strong>7 seconds</strong>.</li>
                    <li>Exhale completely through your mouth, making a whoosh sound, for <strong>8 seconds</strong>.</li>
                    <li>Repeat this cycle up to 4 times.</li>
                </ol>
            </div>
        )
    },
    {
        id: 'grounding',
        title: 'Grounding Techniques',
        icon: <Anchor className="text-amber-500" size={24} />,
        color: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
        description: 'Use the 5-4-3-2-1 method to bring your focus back to the present.',
        content: (
            <div className="space-y-4">
                <p className="text-sm">When you feel overwhelmed, use your five senses to ground yourself in the physical world.</p>
                <div className="space-y-2 text-sm text-[var(--text-muted)] ml-2 border-l-2 border-amber-300 pl-4">
                    <p><strong>5</strong> things you can see around you.</p>
                    <p><strong>4</strong> things you can physically feel (e.g., your shirt on your shoulders).</p>
                    <p><strong>3</strong> things you can hear.</p>
                    <p><strong>2</strong> things you can smell.</p>
                    <p><strong>1</strong> thing you can taste.</p>
                </div>
            </div>
        )
    },
    {
        id: 'journaling',
        title: 'Journaling Prompts',
        icon: <BookOpen className="text-purple-500" size={24} />,
        color: 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
        description: 'Release your thoughts onto paper with guided prompts.',
        content: (
            <div className="space-y-4">
                <p className="text-sm">Grab a pen and paper. Don't worry about spelling or grammar—just write whatever comes to mind.</p>
                <ul className="list-disc list-inside space-y-2 text-sm text-[var(--text-muted)] ml-2">
                    <li>What are three things that are going well right now?</li>
                    <li>What is a boundary I need to set to protect my peace?</li>
                    <li>Describe your perfect, stress-free day in detail.</li>
                    <li>What is something you are proud of yourself for surviving?</li>
                    <li>If my anxiety/sadness could speak, what is it trying to tell me?</li>
                </ul>
            </div>
        )
    },
    {
        id: 'meditation',
        title: 'Meditation & Relaxation',
        icon: <PlayCircle className="text-pink-500" size={24} />,
        color: 'bg-pink-50 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800',
        description: 'Guided audio tracks and visual meditations to help you unwind.',
        content: (
            <div className="space-y-4">
                <p className="text-sm">Sometimes hearing a calm voice can make all the difference. Try these curated free resources:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <a href="https://www.youtube.com/watch?v=inpok4MKVLM" target="_blank" rel="noreferrer" className="card p-3 flex items-center gap-3 hover:bg-[var(--border-color)]">
                        <PlayCircle size={18} className="text-[var(--text-muted)]" />
                        <span className="text-sm font-medium">10-Minute Calm</span>
                    </a>
                    <a href="https://www.youtube.com/watch?v=ZToicYcHIOU" target="_blank" rel="noreferrer" className="card p-3 flex items-center gap-3 hover:bg-[var(--border-color)]">
                        <PlayCircle size={18} className="text-[var(--text-muted)]" />
                        <span className="text-sm font-medium">Anxiety Relief</span>
                    </a>
                    <a href="https://www.youtube.com/watch?v=1vx8iUvvrKU" target="_blank" rel="noreferrer" className="card p-3 flex items-center gap-3 hover:bg-[var(--border-color)]">
                        <PlayCircle size={18} className="text-[var(--text-muted)]" />
                        <span className="text-sm font-medium">Progressive Muscle</span>
                    </a>
                    <a href="https://www.youtube.com/watch?v=syx3a1_LeFo" target="_blank" rel="noreferrer" className="card p-3 flex items-center gap-3 hover:bg-[var(--border-color)]">
                        <PlayCircle size={18} className="text-[var(--text-muted)]" />
                        <span className="text-sm font-medium">Sleep Meditation</span>
                    </a>
                </div>
            </div>
        )
    }
];

function CopingCard({ strategy }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div layout className={`border rounded-2xl overflow-hidden transition-colors ${strategy.color}`}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-6 flex flex-col md:flex-row md:items-center justify-between text-left focus:outline-none"
            >
                <div className="flex items-start md:items-center gap-4">
                    <div className="p-3 bg-[var(--card-color)]/50 rounded-xl shadow-sm">
                        {strategy.icon}
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-[var(--text-color)]">{strategy.title}</h3>
                        <p className="text-sm mt-1 opacity-80 text-[var(--text-muted)]">{strategy.description}</p>
                    </div>
                </div>
                <div className="mt-4 md:mt-0 p-2 rounded-full bg-[var(--card-color)]/30 self-end md:self-auto">
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 pt-0 border-t border-[var(--border-color)]/30">
                            <div className="mt-4 text-[var(--text-color)] bg-[var(--card-color)] p-5 rounded-2xl shadow-sm">
                                {strategy.content}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function CopingLibrary() {
    return (
        <div className="min-h-screen pt-24 pb-12 px-6 container mx-auto max-w-4xl">
            <div className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Coping Library</h1>
                <p className="text-lg text-[var(--text-muted)]">Practical tools to help you navigate difficult moments, whenever you need them.</p>
            </div>

            <div className="grid gap-6">
                {COPING_STRATEGIES.map((strategy) => (
                    <CopingCard key={strategy.id} strategy={strategy} />
                ))}
            </div>
        </div>
    );
}
