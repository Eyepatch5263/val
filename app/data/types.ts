export type EmotionalState = 'neutral' | 'hopeful' | 'doubtful' | 'rain' | 'celebration';

export interface DialogueLine {
    id: string;
    text: string;
    delay?: number;
}

export interface Choice {
    id: string;
    text: string;
    emoji?: string;
    nextSceneId: string;
    isYes?: boolean;
    isNo?: boolean;
}

export interface Scene {
    id: string;
    chapter?: string;
    chapterTitle?: string;
    image?: string;
    dialogues: DialogueLine[];
    choices?: Choice[];
    emotion: EmotionalState;
    background: 'evening' | 'cafe' | 'stars' | 'rain' | 'lights' | 'celebration' | 'memory';
    autoAdvance?: boolean;
    autoAdvanceDelay?: number;
    nextSceneId?: string;
    isFinalScene?: boolean;
    finalMessage?: string;
}

export interface StoryState {
    currentSceneId: string;
    noCount: number;
    visitedScenes: string[];
    emotionalProgression: number;
}
