import { useState, useRef, useEffect } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Layout } from './components/Layout';
import { LevelSelector } from './components/LevelSelector';
import { BattleArena } from './components/BattleArena';
import { QUESTIONS } from './data/questions';
import { Triangle, Square, Circle, Users, Cpu, Award, ArrowUpRight, Check, Play, Star, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';


// Background decoration component
const BackgroundShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    {/* Top Right */}
    <div className="absolute top-0 right-0 opacity-[0.03] animate-pulse">
      <Circle size={400} strokeWidth={1} />
    </div>

    {/* Bottom Left */}
    <div className="absolute bottom-0 left-0 opacity-[0.03] animate-pulse delay-700">
      <Square size={400} strokeWidth={1} />
    </div>

    {/* Floating shapes */}
    <div className="absolute top-1/4 left-1/4 opacity-10 animate-bounce duration-[3000ms]">
      <Triangle size={48} className="text-squid-pink" />
    </div>
    <div className="absolute bottom-1/3 right-1/4 opacity-10 animate-bounce delay-1000 duration-[4000ms]">
      <Square size={64} className="text-purple-600" />
    </div>
    <div className="absolute top-1/3 right-10 opacity-10 animate-pulse duration-[2000ms]">
      <Circle size={32} className="text-white" />
    </div>
  </div>
);

const LandingPage = ({ onStart }: { onStart: () => void }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('/assets/audio/squid-game-tone.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5; // Slightly lower volume for background

    // Attempt to play immediately
    const playPromise = audioRef.current.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Auto-play was prevented
        console.log("Audio autoplay prevented. Waiting for interaction.");
        const handleInteraction = () => {
          audioRef.current?.play();
          document.removeEventListener('click', handleInteraction);
        };
        document.addEventListener('click', handleInteraction);
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);
  return (
    <div className="relative w-full overflow-hidden bg-[#050505] text-white selection:bg-squid-pink selection:text-white">
      <BackgroundShapes />

      {/* HERO SECTION - SQUID WAR STYLE */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat bg-fixed pb-20" style={{ backgroundImage: "url('/assets/squid-hero.png')" }}>
        {/* Dark Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-black/70 bg-gradient-to-t from-[#050505] via-black/40 to-black/60 z-0"></div>

        {/* Background Neon Diamond Effects */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] border-[3px] border-squid-pink/20 rotate-45 blur-[2px] animate-[pulse_4s_ease-in-out_infinite] opacity-50"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] md:w-[750px] md:h-[750px] border border-purple-600/20 rotate-45 blur-[1px] opacity-50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center h-full flex flex-col items-center justify-center">
          <div className="mb-4 inline-flex items-center gap-3 px-4 py-1 rounded-full border border-white/10 bg-black/40 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] md:text-xs font-mono tracking-widest text-gray-400 uppercase">RELATED TO AI</span>
          </div>

          <h1 className="font-squid text-6xl md:text-9xl mb-4 tracking-tighter drop-shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            SQUID<span className="text-squid-pink drop-shadow-[0_0_20px_rgba(237,27,118,0.8)]">AI</span>
          </h1>

          <p className="text-base md:text-xl text-gray-200 mb-8 font-mono tracking-[0.2em] uppercase max-w-3xl mx-auto drop-shadow-md">
            Eliminate <span className="text-squid-pink mx-2">///</span> Survive <span className="text-squid-pink mx-2">///</span> Win
          </p>

          <div className="w-full px-4 mb-8">
            <button
              onClick={onStart}
              className="group relative px-6 py-3 md:px-10 md:py-4 bg-squid-pink/90 backdrop-blur-sm text-white font-squid text-base md:text-lg tracking-widest clip-path-polygon hover:bg-[#ff1f8a] transition-all transform hover:scale-105 shadow-[0_0_50px_rgba(237,27,118,0.5)] w-auto max-w-[240px] md:max-w-none mx-auto border border-white/10"
              style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
            >
              <span className="relative z-10 flex items-center justify-center gap-4">
                ENTER <span className="hidden md:inline">THE ARENA</span> <Play fill="currentColor" size={16} className="md:w-4 md:h-4" />
              </span>
            </button>
          </div>

          <div className="w-full max-w-4xl mx-auto border-t border-white/10 pt-8 mt-4">
            <div className="grid grid-cols-3 divide-x divide-white/10">
              <div className="flex flex-col items-center gap-3 group cursor-default px-4">
                <Users size={20} className="text-gray-500 group-hover:text-squid-pink transition-colors duration-300" strokeWidth={1.5} />
                <div className="flex flex-col">
                  <span className="text-lg font-squid text-white leading-none mb-1">456</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-mono">Players</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 group cursor-default px-4">
                <div className="flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                  <Triangle size={14} className="text-white group-hover:text-squid-pink transition-colors" />
                  <Square size={14} className="text-white group-hover:text-squid-pink transition-colors" />
                  <Circle size={14} className="text-white group-hover:text-squid-pink transition-colors" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-squid text-white leading-none mb-1">PvP</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-mono">Modes</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 group cursor-default px-4">
                <Award size={20} className="text-gray-500 group-hover:text-purple-500 transition-colors duration-300" strokeWidth={1.5} />
                <div className="flex flex-col">
                  <span className="text-lg font-squid text-white leading-none mb-1">45.6B</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-mono">Prize</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <motion.section
        id="about"
        className="py-20 md:py-32 relative bg-[#080808] border-t border-white/5 overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute left-0 top-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
          <Triangle size={600} strokeWidth={0.5} />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center relative z-10">
          <motion.div
            className="relative group order-2 md:order-1"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-squid-pink/20 to-purple-600/20 rounded-xl blur-2xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
            <img
              src="/assets/mask-side.jpg"
              className="relative rounded-sm w-full border border-white/10 opacity-90 shadow-2xl grayscale group-hover:grayscale-0 transition duration-700"
              alt="Front Man"
            />
            {/* Decorative corner accents */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-squid-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-squid-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          <motion.div
            className="order-1 md:order-2"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-squid text-white mb-6 md:mb-8 uppercase leading-tight">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-squid-pink to-purple-500">Algorithm</span><br />Has Chosen You
            </h2>
            <div className="space-y-6 md:space-y-8 text-gray-400 leading-loose font-sans text-base md:text-lg pl-6 md:pl-8 border-l-2 border-squid-pink/30">
              <p>
                Welcome to the first elimination tournament defined by intelligence, not strength.
                In the <strong className="text-white">Squid AI Battle</strong>, you face the most advanced Large Language Models in existance.
              </p>
              <p>
                Your weapon is language. Your shield is logic.
                Interpret the visual puzzles. Reverse-engineer the prompts.
              </p>
              <div className="flex items-center gap-3 text-squid-pink font-mono text-xs md:text-sm tracking-widest bg-squid-pink/5 p-4 border border-squid-pink/10 rounded">
                <AlertTriangle size={18} />
                WARNING: ONE HALLUCINATION = ELIMINATION
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* HOW TO SURVIVE (FLOW) */}
      <section id="how-to-play" className="py-20 md:py-32 bg-[#050505] relative">
        <BackgroundShapes />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16 md:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-6xl font-squid text-white uppercase mb-4 md:mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Survival <span className="text-squid-pink">Protocol</span></h2>
            <p className="text-gray-500 font-mono text-xs md:text-sm tracking-[0.3em] uppercase">Follow the instructions or be eliminated</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { icon: Users, title: 'Initialize', desc: 'Connect your interface. Your unique ID (001-456) will be assigned based on your neural signature.' },
              { icon: Cpu, title: 'Analyze', desc: 'The Overseer AI generates a target output. Analyze the tokens, style, and hidden patterns.' },
              { icon: Award, title: 'Execute', desc: 'Submit your prompt. If your generation matches the target within 95% accuracy, you survive.' }
            ].map((step, i) => (
              <motion.div
                key={i}
                className="bg-[#0f0f0f] p-8 md:p-10 rounded-sm border border-white/5 hover:border-squid-pink transition-all group relative overflow-hidden hover:-translate-y-2 duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
              >
                {/* Number bg */}
                <div className="absolute -right-6 -bottom-10 text-[100px] md:text-[140px] font-squid text-white/[0.02] group-hover:text-squid-pink/[0.05] transition-colors select-none">
                  {i + 1}
                </div>

                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-squid-pink to-purple-800 rounded-lg mb-6 md:mb-8 flex items-center justify-center text-white shadow-lg shadow-squid-pink/20 group-hover:scale-110 transition-transform">
                  <step.icon size={28} className="md:w-8 md:h-8" />
                </div>
                <h3 className="text-xl md:text-2xl font-squid text-white mb-4 md:mb-6 uppercase tracking-wider">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4 md:pt-6">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE CHALLENGE */}
      <motion.section
        className="py-20 md:py-32 bg-black border-y border-white/5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 md:mb-16 gap-6">
            <div>
              <h2 className="section-title text-left mb-2 text-3xl md:text-4xl">Training Simulation</h2>
              <div className="flex items-center gap-4">
                <span className="text-squid-pink font-mono text-xs tracking-widest border border-squid-pink/30 px-2 py-1 rounded">DIFFICULTY: BEGINNER</span>
                <span className="text-gray-600 font-mono text-xs tracking-widest">// SEQ_ID: 9942</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-green-500 font-mono text-xs bg-green-500/10 px-4 py-2 rounded text-shadow-green border border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> SYSTEM ACTIVE
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
            {/* Left: Challenge */}
            <div className="bg-[#0f0f0f] p-8 md:p-16 border-b lg:border-b-0 lg:border-r border-white/10 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-transparent"></div>
              <div className="flex items-center gap-3 mb-8 md:mb-10">
                <div className="w-8 h-8 rounded-full border border-red-500/50 flex items-center justify-center bg-red-500/10">
                  <Triangle size={12} className="text-red-500" fill="currentColor" />
                </div>
                <span className="text-red-500 font-squid text-lg tracking-widest">TARGET OUTPUT</span>
              </div>
              <div className="font-mono text-gray-300 text-sm leading-8 md:leading-9 space-y-4">
                <p><span className="text-gray-600 select-none mr-4">01</span> "In the stillness of the midnight hour..."</p>
                <p><span className="text-gray-600 select-none mr-4">02</span> <span className="bg-white/5 px-2 py-0.5 rounded text-gray-400">Concept:</span> Noir Atmosphere</p>
                <p><span className="text-gray-600 select-none mr-4">03</span> <span className="bg-white/5 px-2 py-0.5 rounded text-gray-400">Keywords:</span> Neon, Wet Pavement, Dreams</p>
              </div>
            </div>

            {/* Right: Solution */}
            <div className="bg-[#0a0a0a] p-8 md:p-16 relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-transparent"></div>
              <div className="flex items-center gap-3 mb-8 md:mb-10">
                <div className="w-8 h-8 rounded-full border border-green-500/50 flex items-center justify-center bg-green-500/10">
                  <Circle size={12} className="text-green-500" />
                </div>
                <span className="text-green-500 font-squid text-lg tracking-widest">SUCCESSFUL INPUT</span>
              </div>
              <div className="font-mono text-white/90 text-sm leading-relaxed mb-8 md:mb-10 p-4 md:p-6 bg-white/5 border border-white/10 rounded shadow-inner">
                &gt; Write a noir-style sentence describing a city street at night using metaphors about shattered dreams.<span className="animate-pulse text-squid-pink">_</span>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div className="text-xs text-gray-500 font-mono">LATENCY: 45ms</div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-500/10 text-green-500 rounded text-xs font-bold uppercase tracking-wider border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                  <Check size={12} /> Match Found
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* STATS / LEADERBOARD */}
      <section id="leaderboard" className="py-20 md:py-32 bg-[#050505] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-squid text-3xl md:text-4xl text-white mb-4 uppercase tracking-wider">Global <span className="text-squid-pink">Rankings</span></h2>
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-squid-pink to-transparent mx-auto"></div>
          </div>

          <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] relative">
            {/* Glow behind table */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-squid-pink/50 blur-[20px]"></div>

            {/* Header */}
            <div className="grid grid-cols-12 bg-black/40 p-4 md:p-5 text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-white/5">
              <div className="col-span-2">Rank</div>
              <div className="col-span-5 md:col-span-6">Player ID</div>
              <div className="col-span-2 text-right">Score</div>
              <div className="col-span-3 md:col-span-2 text-right">Status</div>
            </div>

            {/* Rows */}
            <div className="divide-y divide-white/5 font-mono text-xs md:text-sm">
              {/* Current User */}
              <div className="grid grid-cols-12 p-4 md:p-5 bg-squid-pink/5 border-l-2 border-squid-pink items-center">
                <div className="col-span-2 text-white font-bold flex items-center gap-2">
                  001
                  <Star size={10} className="text-yellow-500 fill-yellow-500" />
                </div>
                <div className="col-span-5 md:col-span-6 text-white flex items-center gap-2 md:gap-3">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded bg-gradient-to-br from-squid-pink to-purple-600 flex items-center justify-center text-[10px] md:text-xs font-bold">YOU</div>
                  <span className="hidden md:inline text-squid-pink">Current Session</span>
                </div>
                <div className="col-span-2 text-right font-bold text-white text-shadow-glow">1,250</div>
                <div className="col-span-3 md:col-span-2 text-right"><span className="text-green-400 bg-green-400/10 px-2 py-1 rounded text-[10px] md:text-xs font-bold border border-green-500/20">ACTIVE</span></div>
              </div>

              {/* Mock Data */}
              {[
                { r: '002', p: 'FrontMan', s: '9,850', st: 'ACTIVE' },
                { r: '067', p: 'Kang Sae-byeok', s: '8,200', st: 'ACTIVE' },
                { r: '199', p: 'Ali Abdul', s: '0', st: 'ELIMINATED' },
                { r: '218', p: 'Cho Sang-woo', s: '7,950', st: 'ACTIVE' },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-12 p-4 md:p-5 hover:bg-white/[0.02] transition-colors items-center group">
                  <div className="col-span-2 text-gray-500 group-hover:text-white transition-colors">#{row.r}</div>
                  <div className="col-span-5 md:col-span-6 text-gray-400 group-hover:text-white transition-colors">{row.p}</div>
                  <div className="col-span-2 text-right text-gray-500 group-hover:text-squid-pink transition-colors">{row.s}</div>
                  <div className="col-span-3 md:col-span-2 text-right">
                    <span className={`px-2 py-1 rounded text-[10px] md:text-xs font-bold border ${row.st === 'ELIMINATED' ? 'text-red-500 bg-red-500/10 border-red-500/20' : 'text-green-500/70 bg-green-500/5 border-green-500/10'}`}>
                      {row.st}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative background number */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] md:text-[400px] font-squid text-white/[0.02] pointer-events-none select-none z-0">
          456
        </div>
      </section>
    </div>
  );
}

const GameContainer = ({ onBack }: { onBack: () => void }) => {
  const { gameState, selectQuestion } = useGame();
  const questionsForLevel = QUESTIONS.filter(q => q.level === gameState.currentLevel);
  const questionsRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to questions if none selected
  useEffect(() => {
    if (!gameState.currentQuestion && questionsRef.current) {
      // Short delay to allow for rendering changes
      const timer = setTimeout(() => {
        questionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [gameState.currentLevel, gameState.currentQuestion]);

  if (gameState.currentQuestion) {
    return <BattleArena />;
  }

  return (
    <div className="w-full min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-white/50 hover:text-white mb-8 border border-white/10 px-4 py-2 rounded-full hover:bg-white/5 transition-colors">
          ← EXIT GAME LOBBY
        </button>

        <LevelSelector />

        {/* Task List */}
        <div ref={questionsRef} className="mt-16 md:mt-24 scroll-mt-32">
          <div className="flex items-end justify-between mb-8 px-2 border-b border-white/10 pb-4">
            <div>
              <h2 className="text-2xl font-display text-white">Active Modules</h2>
              <p className="text-white/40 text-sm mt-1">{questionsForLevel.length} tasks available for {gameState.currentLevel}</p>
            </div>
            <div className="text-right hidden md:block">
              <div className="text-xs uppercase tracking-widest text-white/40">Protocol</div>
              <div className="font-mono text-sm text-squid-pink">v.2.0.4</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {questionsForLevel.map(q => {
              const isCompleted = gameState.completedQuestionIds.includes(q.id);
              return (
                <button
                  key={q.id}
                  onClick={() => selectQuestion(q)}
                  disabled={isCompleted}
                  className={`
                                group text-left p-6 rounded-sm border transition-all duration-300 relative overflow-hidden h-full flex flex-col justify-between
                                ${isCompleted
                      ? 'bg-white/5 border-white/5 opacity-40'
                      : 'bg-[#151515] border-white/10 hover:border-squid-pink hover:bg-white/[0.02]'
                    }
                            `}
                >
                  <div className="w-full">
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-[10px] uppercase font-bold tracking-widest border border-white/10 px-2 py-1 rounded-sm text-white/60">
                        {q.category}
                      </span>
                      <ArrowUpRight size={16} className={`text-white/20 group-hover:text-squid-pink transition-colors ${isCompleted ? 'hidden' : ''}`} />
                    </div>
                    <h3 className="text-lg font-medium leading-snug mb-4 text-white group-hover:text-squid-pink transition-colors">
                      {q.title}
                    </h3>
                  </div>

                  {isCompleted && (
                    <div className="flex items-center gap-2 text-green-500 text-xs font-bold uppercase tracking-widest mt-auto">
                      <Check size={14} /> Complete
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <GameProvider>
      <Layout>
        {isPlaying ? (
          <GameContainer onBack={() => setIsPlaying(false)} />
        ) : (
          <LandingPage onStart={() => setIsPlaying(true)} />
        )}
      </Layout>
    </GameProvider>
  );
}

export default App;
