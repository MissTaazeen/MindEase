import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircleHeart, Shield, Sparkles, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="relative min-h-screen overflow-hidden flex flex-col pt-24">
            {/* Background animated blobs */}
            <div className="absolute top-0 -left-64 w-96 h-96 bg-indigo-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob dark:bg-indigo-500/20"></div>
            <div className="absolute top-0 -right-64 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 dark:bg-purple-500/20"></div>
            <div className="absolute -bottom-64 left-20 w-96 h-96 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000 dark:bg-pink-500/20"></div>

            <main className="flex-1 flex flex-col items-center justify-center container mx-auto px-6 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center max-w-3xl"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                        You don't have to <br className="hidden md:block" /> carry it alone.
                    </h1>
                    <p className="text-xl md:text-2xl text-[var(--text-muted)] mb-12">
                        MindEase is an AI-powered, anonymous mental health support space for students.
                    </p>
                    <button
                        onClick={() => navigate('/chat')}
                        className="btn btn-primary px-8 py-4 text-lg md:text-xl shadow-xl hover:shadow-2xl shadow-indigo-500/30"
                    >
                        Start Talking — It's Anonymous
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="grid md:grid-cols-3 gap-8 mt-24 w-full max-w-5xl"
                >
                    <div className="card p-8 flex flex-col items-center text-center group hover:-translate-y-1">
                        <div className="p-4 bg-indigo-100 dark:bg-indigo-900/40 rounded-full mb-6 group-hover:scale-110 transition-transform">
                            <Shield className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">100% Anonymous</h3>
                        <p className="text-[var(--text-muted)]">No login, no signups, no personal data collected. Just a private safe space.</p>
                    </div>
                    <div className="card p-8 flex flex-col items-center text-center group hover:-translate-y-1">
                        <div className="p-4 bg-purple-100 dark:bg-purple-900/40 rounded-full mb-6 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">AI-Powered</h3>
                        <p className="text-[var(--text-muted)]">Advanced empathy model that understands your emotions and guides you.</p>
                    </div>
                    <div className="card p-8 flex flex-col items-center text-center group hover:-translate-y-1">
                        <div className="p-4 bg-pink-100 dark:bg-pink-900/40 rounded-full mb-6 group-hover:scale-110 transition-transform">
                            <MessageCircleHeart className="w-8 h-8 text-pink-600 dark:text-pink-400" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Safe Space</h3>
                        <p className="text-[var(--text-muted)]">A judgment-free zone to vent, explore your feelings, and find coping tools.</p>
                    </div>
                </motion.div>
            </main>

            <footer className="w-full mt-24 border-t border-[var(--border-color)] bg-[var(--card-color)] z-10">
                <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-sm text-[var(--text-muted)]">
                    <p>© {new Date().getFullYear()} MindEase. Always here.</p>
                    <div className="flex flex-col md:flex-row items-center gap-4 mt-4 md:mt-0">
                        <span className="font-semibold text-[var(--text-color)] flex items-center gap-2">
                            <Phone size={16} /> Indian Helplines:
                        </span>
                        <a href="tel:9152987821" className="hover:text-indigo-500 transition-colors">iCall: 9152987821</a>
                        <span className="hidden md:inline">•</span>
                        <a href="tel:18602662345" className="hover:text-indigo-500 transition-colors">Vandrevala Foundation: 1860-2662-345</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
