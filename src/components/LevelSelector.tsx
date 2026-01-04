import { useGame } from '../context/GameContext';
import { Circle, Triangle, Square } from 'lucide-react';

export const LevelSelector = () => {
    const { setLevel } = useGame();

    const games = [
        {
            id: 'Beginner',
            title: 'Red Light, Green Light',
            desc: 'Basic Prompting. Move carefully.',
            icon: Circle,
            difficulty: 'HARD',
            prize: '45.6B'
        },
        {
            id: 'Intermediate',
            title: 'Sugar Honeycombs',
            desc: 'Precision Required. No errors allowed.',
            icon: Triangle,
            difficulty: 'EXTREME',
            prize: '100B'
        },
        {
            id: 'Expert',
            title: 'Glass Bridge',
            desc: 'High Stakes step-by-step logic.',
            icon: Square,
            difficulty: 'FATAL',
            prize: '456B'
        }
    ] as const;

    return (
        <div id="games" className="py-20 bg-squid-dark">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="section-title text-center mb-16">Select Your Game</h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-12">
                    {games.map((game) => (
                        <div key={game.id} className="group relative bg-[#151515] border border-white/10 hover:border-squid-pink transition-all duration-300 rounded-sm p-8 flex flex-col items-center text-center overflow-hidden hover:scale-[1.02]">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-squid-pink to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className="mb-8 p-4 rounded-full bg-white/5 group-hover:bg-squid-pink/10 transition-colors duration-300">
                                <game.icon size={56} strokeWidth={1.5} className="text-squid-pink" />
                            </div>

                            <h3 className="font-squid text-2xl mb-3 text-white">{game.title}</h3>
                            <p className="text-gray-400 mb-8 font-mono text-xs tracking-wide">{game.desc}</p>

                            <div className="mt-auto w-full space-y-6">
                                <div className="flex justify-center gap-4 text-[10px] font-bold font-mono tracking-widest text-gray-500 uppercase border-t border-white/5 pt-6">
                                    <span className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                        {game.difficulty}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                                        {game.prize}
                                    </span>
                                </div>

                                <button
                                    onClick={() => setLevel(game.id as any)}
                                    className="w-full py-4 bg-squid-pink text-white font-squid text-lg tracking-widest hover:bg-white hover:text-squid-pink transition-all"
                                >
                                    ENTER GAME
                                </button>
                            </div>

                            <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-squid-pink/10 blur-[50px] rounded-full pointer-events-none" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
