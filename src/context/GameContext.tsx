import { createContext, useContext, useState, type ReactNode } from 'react';
import { type Question } from '../data/questions';

type GameState = {
    score: number;
    completedQuestionIds: string[];
    currentLevel: 'Beginner' | 'Intermediate' | 'Expert';
    currentQuestion: Question | null;
};

type AIState = {
    status: 'idle' | 'loading' | 'ready' | 'error';
    message: string;
    progress: number;
};

interface GameContextType {
    gameState: GameState;
    aiState: AIState;
    setAIState: (state: AIState) => void;
    updateScore: (points: number) => void;
    completeQuestion: (id: string) => void;
    setLevel: (level: 'Beginner' | 'Intermediate' | 'Expert') => void;
    selectQuestion: (question: Question | null) => void;
    resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
    const [gameState, setGameState] = useState<GameState>({
        score: 0,
        completedQuestionIds: [],
        currentLevel: 'Beginner',
        currentQuestion: null,
    });

    const [aiState, setAIState] = useState<AIState>({
        status: 'idle',
        message: 'Initialize AI',
        progress: 0,
    });

    const updateScore = (points: number) => {
        setGameState(prev => ({ ...prev, score: prev.score + points }));
    };

    const completeQuestion = (id: string) => {
        setGameState(prev => ({
            ...prev,
            completedQuestionIds: [...prev.completedQuestionIds, id]
        }));
    };

    const setLevel = (level: 'Beginner' | 'Intermediate' | 'Expert') => {
        setGameState(prev => ({ ...prev, currentLevel: level }));
    };

    const selectQuestion = (question: Question | null) => {
        setGameState(prev => ({ ...prev, currentQuestion: question }));
    };

    const resetGame = () => {
        setGameState({
            score: 0,
            completedQuestionIds: [],
            currentLevel: 'Beginner',
            currentQuestion: null,
        });
    };

    return (
        <GameContext.Provider value={{
            gameState,
            aiState,
            setAIState,
            updateScore,
            completeQuestion,
            setLevel,
            selectQuestion,
            resetGame
        }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
};
