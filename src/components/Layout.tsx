import React from 'react';
import { useGame } from '../context/GameContext';
import { Circle, Square, Triangle, Menu, X, Terminal } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const Layout = ({ children }: { children: React.ReactNode }) => {
    const { gameState } = useGame();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <div className="min-h-screen flex flex-col font-sans bg-[#050505] text-white">
            {/* Navigation */}
            <header className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex gap-1.5 text-squid-pink bg-squid-pink/10 p-2 rounded-lg border border-squid-pink/20">
                            <Circle size={14} strokeWidth={3} />
                            <Triangle size={14} strokeWidth={3} />
                            <Square size={14} strokeWidth={3} />
                        </div>
                        <h1 className="font-squid text-2xl tracking-[0.2em] text-white">
                            SQUID<span className="text-squid-pink">AI</span>
                        </h1>
                    </div>

                    <nav className="hidden md:flex items-center gap-12 font-mono text-xs tracking-[0.2em] text-gray-400">
                        <a href="#about" className="hover:text-squid-pink transition-colors uppercase">Data</a>
                        <a href="#how-to-play" className="hover:text-squid-pink transition-colors uppercase">Protocol</a>
                        <a href="#leaderboard" className="hover:text-squid-pink transition-colors uppercase">Rankings</a>
                        <div className="flex items-center gap-3 pl-8 border-l border-white/10">
                            <span className="text-squid-pink">STATUS:</span>
                            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded text-white">
                                <Terminal size={12} />
                                <span>{gameState.score} PTS</span>
                            </div>
                        </div>
                    </nav>

                    <button className="md:hidden text-white hover:text-squid-pink transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>

                    <AnimatePresence>
                        {isMenuOpen && (
                            <motion.nav
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="md:hidden absolute top-full left-0 w-full bg-[#050505] border-b border-white/10 overflow-hidden shadow-2xl"
                            >
                                <div className="flex flex-col p-6 gap-6 font-mono text-sm tracking-[0.2em] text-gray-400">
                                    <a href="#about" className="hover:text-squid-pink transition-colors uppercase" onClick={() => setIsMenuOpen(false)}>Data</a>
                                    <a href="#how-to-play" className="hover:text-squid-pink transition-colors uppercase" onClick={() => setIsMenuOpen(false)}>Protocol</a>
                                    <a href="#leaderboard" className="hover:text-squid-pink transition-colors uppercase" onClick={() => setIsMenuOpen(false)}>Rankings</a>
                                    <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                                        <span className="text-squid-pink">STATUS:</span>
                                        <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded text-white">
                                            <Terminal size={12} />
                                            <span>{gameState.score} PTS</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.nav>
                        )}
                    </AnimatePresence>
                </div>
            </header>

            <main className="flex-1 w-full pt-20">
                {children}
            </main>

            <footer className="bg-black py-12 border-t border-white/10 mt-auto">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="flex justify-center gap-6 mb-8 text-squid-pink">
                        <Circle size={24} strokeWidth={3} />
                        <Triangle size={24} strokeWidth={3} />
                        <Square size={24} strokeWidth={3} />
                    </div>
                    <p className="font-squid text-sm text-gray-500">
                        &copy; 2026 Squid AI Battle. Eliminate or be Eliminated.
                    </p>
                </div>
            </footer>
        </div>
    );
};
