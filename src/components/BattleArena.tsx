import { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { scorePromptWithAI, scoreHeuristic, initAI } from '../services/aiJudge';
import { ArrowLeft, Triangle, AlertTriangle, Disc, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

export const BattleArena = () => {
    const { gameState, aiState, setAIState, updateScore, completeQuestion, selectQuestion } = useGame();
    const [userPrompt, setUserPrompt] = useState('');
    const [isJudging, setIsJudging] = useState(false);
    const [result, setResult] = useState<{ score: number; feedback: string } | null>(null);

    const greenVideoRef = useRef<HTMLVideoElement>(null);
    const redVideoRef = useRef<HTMLVideoElement>(null);
    const scanAudioRef = useRef<HTMLAudioElement | null>(null);
    const singAudioRef = useRef<HTMLAudioElement | null>(null);

    const currentQ = gameState.currentQuestion;

    useEffect(() => {
        if (aiState.status === 'idle') {
            setAIState({ ...aiState, status: 'loading', message: 'Establishing Secure Channel...' });
            initAI((progress, msg) => {
                setAIState({
                    status: progress === 1 ? 'ready' : 'loading',
                    progress,
                    message: msg
                });
            }).catch(() => {
                setAIState({ status: 'error', progress: 0, message: 'AI Connection Lost' });
            });
        }
    }, []);

    // NEW: Red Light / Green Light Mechanic
    const [lightStatus, setLightStatus] = useState<'GREEN' | 'RED'>('GREEN');
    const [penaltyShake, setPenaltyShake] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);

    useEffect(() => {
        if (!gameStarted) return;

        let timer: ReturnType<typeof setTimeout>;

        // Initialize audio refs if they don't exist
        if (!scanAudioRef.current) {
            scanAudioRef.current = new Audio('/assets/audio/scanning.mp3');
            scanAudioRef.current.loop = true;
        }
        if (!singAudioRef.current) {
            singAudioRef.current = new Audio('/assets/audio/singing.mp3');
            singAudioRef.current.loop = true;
        }

        const runCycle = () => {
            // Random duration for current state
            const isGreen = Math.random() > 0.4;
            const nextState = isGreen ? 'GREEN' : 'RED';
            // Random duration between 2s and 10s
            const duration = Math.random() * 8000 + 2000;

            setLightStatus(nextState);

            if (nextState === 'GREEN') {
                // Audio
                singAudioRef.current?.pause();
                if (singAudioRef.current) singAudioRef.current.currentTime = 0;
                scanAudioRef.current?.play().catch(e => console.log('Audio play failed', e));

                // Video
                if (redVideoRef.current) {
                    redVideoRef.current.pause();
                    redVideoRef.current.style.opacity = '0';
                }
                if (greenVideoRef.current) {
                    greenVideoRef.current.style.opacity = '0.4'; // Visible with transparency
                    greenVideoRef.current.play().catch(e => console.log('Video play failed', e));
                }
            } else {
                // RED LIGHT
                // Audio
                scanAudioRef.current?.pause();
                if (scanAudioRef.current) scanAudioRef.current.currentTime = 0;
                singAudioRef.current?.play().catch(e => console.log('Audio play failed', e));

                // Video
                if (greenVideoRef.current) {
                    greenVideoRef.current.pause();
                    greenVideoRef.current.style.opacity = '0';
                }
                if (redVideoRef.current) {
                    redVideoRef.current.style.opacity = '0.4'; // Visible with transparency
                    redVideoRef.current.play().catch(e => console.log('Video play failed', e));
                }
            }

            timer = setTimeout(runCycle, duration);
        };

        // Start cycle
        runCycle();

        return () => {
            clearTimeout(timer);
            scanAudioRef.current?.pause();
            singAudioRef.current?.pause();
        };
    }, [gameStarted]);

    const handleInput = (val: string) => {
        if (lightStatus === 'RED') {
            // PENALTY
            updateScore(-10);
            setPenaltyShake(true);
            setTimeout(() => setPenaltyShake(false), 500);
            // Optional: Don't allow typing? or allow it but penalize? 
            // "no minus marks" implies minus marks exist otherwise.
        }
        setUserPrompt(val);
    };

    const handleSubmit = async () => {
        if (!currentQ || !userPrompt.trim()) return;
        setIsJudging(true);
        setResult(null);

        const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

        try {
            let scoreRes;
            if (aiState.status === 'ready') {
                await delay(1000);
                scoreRes = await scorePromptWithAI(currentQ.targetOutput, userPrompt, currentQ.exampleGood);
            } else {
                await delay(2000);
                scoreRes = scoreHeuristic(userPrompt, currentQ.goodKeywords, currentQ.badKeywords);
            }

            setResult(scoreRes);
            if (scoreRes.score > 70) {
                updateScore(scoreRes.score);
                completeQuestion(currentQ.id);
            }
        } catch (e) {
            setResult({ score: 0, feedback: "Transmission Error" });
        } finally {
            setIsJudging(false);
        }
    };

    const handleNextChallenge = () => {
        selectQuestion(null);
    };

    if (!currentQ) return null;

    return (
        <div className="min-h-screen bg-squid-dark p-4 md:p-6 flex flex-col items-center relative">
            {/* Start Overlay for Audio Context */}
            {!gameStarted && (
                <div className="absolute inset-0 z-50 bg-black/90 flex flex-col items-center justify-center">
                    <button
                        onClick={() => setGameStarted(true)}
                        className="group relative px-12 py-6 bg-squid-pink text-white font-squid text-2xl tracking-widest clip-path-polygon hover:bg-[#ff1f8a] transition-all transform hover:scale-105 shadow-[0_0_50px_rgba(237,27,118,0.5)]"
                        style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
                    >
                        INITIALIZE BATTLE
                    </button>
                    <p className="mt-4 text-gray-400 font-mono text-xs uppercase tracking-widest">
                        // Audio & Visual Systems Required
                    </p>
                </div>
            )}

            {/* Background Videos - Dual Layer for Smooth Switching */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                {/* Green Light Video (Start/Run) */}
                <video
                    ref={greenVideoRef}
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-in-out"
                    style={{ opacity: 0 }}
                >
                    <source src="/assets/video/green-light.mp4" type="video/mp4" />
                </video>

                {/* Red Light Video (Freeze) */}
                <video
                    ref={redVideoRef}
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-in-out"
                    style={{ opacity: 0 }}
                >
                    <source src="/assets/video/red-light.mp4" type="video/mp4" />
                </video>

                <div className="absolute inset-0 bg-gradient-to-t from-squid-dark via-squid-dark/80 to-transparent"></div>
            </div>

            <div className="w-full max-w-6xl relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-6 md:mb-8 border-b border-white/10 pb-4">
                    <button
                        onClick={() => selectQuestion(null)}
                        className="text-gray-500 hover:text-white uppercase tracking-widest text-xs md:text-sm flex items-center gap-2"
                    >
                        <ArrowLeft size={16} /> <span className="hidden md:inline">Abort</span> <span className="md:hidden">Back</span>
                    </button>
                    <div className="text-squid-pink font-squid text-lg md:text-xl tracking-widest">
                        Battle Arena
                    </div>
                    <div className="flex items-center gap-2 text-[10px] md:text-xs font-mono text-gray-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        AI_ONLINE
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
                    {/* Visual / Target */}
                    <div className="bg-[#1a1a1a] border border-white/10 rounded-sm p-6 md:p-8 relative overflow-hidden order-1">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Triangle size={80} className="md:w-[120px] md:h-[120px]" />
                        </div>

                        <span className="inline-block px-2 py-1 bg-squid-pink/20 text-squid-pink text-[10px] font-bold uppercase tracking-widest mb-4 md:mb-8 border border-squid-pink/30">
                            {currentQ.category}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-display font-medium mt-2 leading-tight">{currentQ.title}</h2>

                        <div className="space-y-6 mt-6 md:mt-8">
                            <div>
                                <label className="text-xs text-gray-500 uppercase tracking-widest block mb-2">Required Output</label>
                                <div className="font-mono text-green-400 text-xs md:text-sm leading-relaxed bg-black p-4 md:p-6 border-l-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
                                    {currentQ.targetOutput}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 md:mt-8 flex items-center gap-4 p-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 rounded-sm">
                            <AlertTriangle size={20} className="shrink-0" />
                            <p className="text-xs">Warning: Any output deviation leads to immediate elimination.</p>
                        </div>

                        {/* Red Light / Green Light Indicator */}
                        <div className={`mt-6 p-4 rounded-sm border transition-all duration-300 flex items-center justify-between ${lightStatus === 'GREEN' ? 'bg-green-500/10 border-green-500 text-green-500' : 'bg-red-600/10 border-red-600 text-red-500'}`}>
                            <div className="flex items-center gap-3">
                                {lightStatus === 'GREEN' ? <Mic className="animate-pulse" /> : <Disc className="animate-spin" />}
                                <span className="font-squid text-xl tracking-widest">{lightStatus === 'GREEN' ? 'DOLL SINGING (SAFE)' : 'DOLL WATCHING (FREEZE)'}</span>
                            </div>
                            <div className={`w-4 h-4 rounded-full ${lightStatus === 'GREEN' ? 'bg-green-500 shadow-[0_0_15px_#22c55e]' : 'bg-red-600 shadow-[0_0_15px_#dc2626]'}`}></div>
                        </div>
                    </div>

                    {/* Input Terminal */}
                    <div className="flex flex-col gap-4 md:gap-6 order-2">
                        <div className={`flex-1 bg-black border border-white/10 rounded-sm p-1 ${penaltyShake ? 'animate-[shake_0.5s_ease-in-out] border-red-600' : ''}`}>
                            <textarea
                                value={userPrompt}
                                onChange={(e) => handleInput(e.target.value)}
                                disabled={isJudging || (result?.score || 0) > 70}
                                className="w-full h-48 md:h-64 bg-[#0a0a0a] text-white p-4 md:p-6 font-mono text-sm resize-none focus:outline-none focus:ring-1 focus:ring-squid-pink border-none placeholder-gray-700"
                                placeholder="// Enter Command Protocol..."
                            />
                        </div>

                        {!result || result.score <= 70 ? (
                            <button
                                onClick={handleSubmit}
                                disabled={isJudging || !userPrompt}
                                className={`
                                w-full py-4 text-center font-squid text-lg md:text-xl tracking-widest uppercase transition-all
                                ${isJudging || !userPrompt
                                        ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                        : 'bg-squid-pink text-white hover:bg-white hover:text-squid-pink shadow-[0_0_20px_rgba(237,27,118,0.4)]'}
                            `}
                            >
                                {isJudging ? 'ANALYZING...' : 'SUBMIT RESPONSE'}
                            </button>
                        ) : (
                            <button
                                onClick={handleNextChallenge}
                                className="w-full py-4 text-center font-squid text-lg md:text-xl tracking-widest uppercase transition-all bg-green-500 text-white hover:bg-white hover:text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.4)]"
                            >
                                PROCEED TO NEXT CHALLENGE
                            </button>
                        )}


                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`p-6 border-2 text-center ${result.score >= 70 ? 'border-green-500 bg-green-900/20' : 'border-red-500 bg-red-900/20'}`}
                            >
                                <h3 className={`font-squid text-2xl mb-2 ${result.score >= 70 ? 'text-green-500' : 'text-red-500'}`}>
                                    {result.score >= 70 ? 'PASS' : 'ELIMINATED'}
                                </h3>
                                <div className="text-4xl font-mono font-bold text-white mb-2">{result.score}%</div>
                                <p className="text-sm text-gray-300 font-mono">{result.feedback}</p>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
