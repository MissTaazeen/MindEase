import React, { useState, useEffect, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { Send, Phone, AlertCircle, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:8000/analyze';

const EMOTION_COLORS = {
    anxiety: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    fear: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800', // mapped like stress/anxiety
    sadness: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 border-purple-200 dark:border-purple-800',
    anger: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300 border-red-200 dark:border-red-800',
    joy: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 border-green-200 dark:border-green-800',
    surprise: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800',
    disgust: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300 border-orange-200 dark:border-orange-800',
    neutral: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700',
};

const EMOTION_EMOJIS = {
    anxiety: '😟', fear: '😨', sadness: '😢', anger: '😠',
    joy: '😊', surprise: '😲', disgust: '🤢', neutral: '😌'
};

const HELPLINES = [
    { name: 'iCall', number: '9152987821' },
    { name: 'Vandrevala Foundation', number: '1860-2662-345' },
    { name: 'AASRA', number: '9820466726' }
];

export default function ChatPage() {
    const [messages, setMessages] = useState([
        {
            id: 'welcome',
            sender: 'ai',
            text: "Hi, I'm MindEase. This is a safe, anonymous space — say whatever's on your mind. 💙",
            emotion: null,
            suggestions: [],
            risk: false
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [sessionId] = useState(() => uuidv4());

    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const moodHistory = messages
        .filter(m => m.sender === 'ai' && m.emotion)
        .map(m => m.emotion);

    // Dedup consecutive moods for cleaner sidebar
    const uniqueMoodHistory = moodHistory.filter((mood, index, arr) => index === 0 || mood !== arr[index - 1]).slice(-8);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = { id: uuidv4(), sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        try {
            const res = await axios.post(API_URL, { message: userMessage.text, session_id: sessionId });

            const aiMessage = {
                id: uuidv4(),
                sender: 'ai',
                text: res.data.response,
                emotion: res.data.emotion,
                suggestions: res.data.suggestions,
                risk: res.data.risk
            };

            setMessages(prev => [...prev, aiMessage]);
        } catch (error) {
            console.error(error);
            const fallback = {
                id: uuidv4(),
                sender: 'ai',
                text: "I'm having a little trouble connecting right now, but I'm still here. Please take a deep breath.",
                emotion: 'neutral',
                suggestions: [],
                risk: false
            };
            setMessages(prev => [...prev, fallback]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="flex h-screen pt-20 pb-4 md:pb-8 px-4 md:px-8 gap-6 max-w-7xl mx-auto w-full">
            {/* Sidebar - hidden on mobile */}
            <div className="hidden md:flex flex-col w-64 card p-6 h-full shrink-0">
                <h2 className="font-semibold text-lg mb-6 flex items-center gap-2">
                    <Sparkles size={18} className="text-indigo-500" />
                    Mood History
                </h2>
                <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                    {uniqueMoodHistory.length === 0 ? (
                        <p className="text-sm text-[var(--text-muted)] text-center mt-10">Your session mood patterns will appear here.</p>
                    ) : (
                        <AnimatePresence>
                            {uniqueMoodHistory.reverse().map((mood, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`px-3 py-2 rounded-xl text-sm capitalize border ${EMOTION_COLORS[mood] || EMOTION_COLORS.neutral} flex items-center gap-2 font-medium`}
                                >
                                    <span>{EMOTION_EMOJIS[mood] || EMOTION_EMOJIS.neutral}</span>
                                    {mood}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-full relative">
                <div className="flex-1 overflow-y-auto space-y-6 pb-24 scrollbar-hide px-2">
                    <AnimatePresence initial={false}>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                            >
                                {msg.risk ? (
                                    <div className="card border-2 border-amber-400 dark:border-amber-500/50 p-6 shadow-md w-full max-w-md bg-amber-50/50 dark:bg-amber-950/20">
                                        <div className="flex items-start gap-3 mb-4">
                                            <AlertCircle className="text-amber-500 shrink-0 mt-1" />
                                            <p className="text-[var(--text-color)] text-lg font-medium leading-relaxed">
                                                I'm really holding space for you right now. It sounds like you are carrying a tremendously heavy burden. Please know that your life has immense value, even when it doesn't feel like it.
                                            </p>
                                        </div>
                                        <p className="mb-4 text-sm font-medium text-[var(--text-muted)]">These free, confidential helplines are available 24/7 with trained professionals who care:</p>
                                        <div className="space-y-3">
                                            {HELPLINES.map((helpline, i) => (
                                                <div key={i} className="flex items-center justify-between bg-[var(--card-color)] p-3 rounded-xl border border-[var(--border-color)]">
                                                    <div>
                                                        <p className="font-semibold text-sm">{helpline.name}</p>
                                                        <p className="text-xs text-[var(--text-muted)]">{helpline.number}</p>
                                                    </div>
                                                    <a
                                                        href={`tel:${helpline.number.replace(/-/g, '')}`}
                                                        className="bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-900/50 dark:text-amber-300 dark:hover:bg-amber-900 p-2 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
                                                    >
                                                        <Phone size={14} /> Call Now
                                                    </a>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div
                                            className={`relative group px-5 py-3.5 rounded-2xl md:text-[1.05rem] leading-relaxed shadow-sm ${msg.sender === 'user'
                                                    ? 'bg-indigo-600 text-white rounded-br-none'
                                                    : 'bg-[var(--card-color)] text-[var(--text-color)] border border-[var(--border-color)] rounded-bl-none'
                                                }`}
                                        >
                                            {msg.sender === 'ai' && msg.emotion && (
                                                <div className="absolute -top-3 left-4 flex shadow-sm">
                                                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${EMOTION_COLORS[msg.emotion] || EMOTION_COLORS.neutral}`}>
                                                        {EMOTION_EMOJIS[msg.emotion]} {msg.emotion} detected
                                                    </span>
                                                </div>
                                            )}
                                            <span className={msg.sender === 'ai' && msg.emotion ? 'mt-2 block' : ''}>{msg.text}</span>
                                        </div>

                                        {msg.sender === 'ai' && msg.suggestions?.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-2 ml-1">
                                                {msg.suggestions.map((sug, idx) => (
                                                    <Link
                                                        key={idx}
                                                        to="/coping"
                                                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-300 dark:hover:bg-indigo-900/50 border border-indigo-100 dark:border-indigo-800 transition-colors"
                                                    >
                                                        Try {sug} <ChevronRight size={12} />
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                )}
                            </motion.div>
                        ))}

                        {isTyping && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start max-w-[85%] mr-auto">
                                <div className="bg-[var(--card-color)] border border-[var(--border-color)] px-5 py-4 rounded-2xl rounded-bl-none shadow-sm flex gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                                </div>
                            </motion.div>
                        )}
                        <div ref={messagesEndRef} className="h-4" />
                    </AnimatePresence>
                </div>

                {/* Input area */}
                <div className="absolute bottom-0 left-0 right-0 bg-[var(--bg-color)] pt-2 md:pt-4">
                    <form onSubmit={handleSubmit} className="flex items-end gap-2 max-w-3xl mx-auto">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSubmit(e);
                                }
                            }}
                            placeholder="What's on your mind?..."
                            className="w-full resize-none rounded-2xl border border-[var(--border-color)] bg-[var(--card-color)] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none p-4 pr-12 shadow-sm text-[var(--text-color)] placeholder:text-[var(--text-muted)] max-h-32 min-h-[56px] transition-all"
                            rows={1}
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || isTyping}
                            className="absolute right-3 bottom-3 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send size={20} className="pl-0.5" />
                        </button>
                    </form>
                    <p className="text-center text-[10px] text-[var(--text-muted)] mt-2 pb-2">
                        MindEase is an AI model. In an emergency, please use the provided helplines.
                    </p>
                </div>
            </div>
        </div>
    );
}
