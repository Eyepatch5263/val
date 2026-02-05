'use client';

import { useState, useCallback } from 'react';
import { StoryState, Scene, Choice } from '../data/types';
import { getScene, storyScenes } from '../data/story';

const TOTAL_SCENES = Object.keys(storyScenes).length;

export function useStoryState() {
    const [state, setState] = useState<StoryState>({
        currentSceneId: 'intro-1',
        noCount: 0,
        visitedScenes: [],
        emotionalProgression: 0,
    });

    const [hasStarted, setHasStarted] = useState(false);
    const [showDialogueComplete, setShowDialogueComplete] = useState(false);
    const [showFinalMessage, setShowFinalMessage] = useState(false);

    const currentScene: Scene = getScene(state.currentSceneId);

    const startStory = useCallback(() => {
        setHasStarted(true);
    }, []);

    const goToScene = useCallback((sceneId: string) => {
        setShowDialogueComplete(false);
        setState(prev => ({
            ...prev,
            currentSceneId: sceneId,
            visitedScenes: [...prev.visitedScenes, sceneId],
            emotionalProgression: Math.min(100, prev.emotionalProgression + 5),
        }));
    }, []);

    const handleDialogueComplete = useCallback(() => {
        setShowDialogueComplete(true);
    }, []);

    const handleContinue = useCallback(() => {
        if (currentScene.isFinalScene) {
            setShowFinalMessage(true);
            return;
        }

        if (currentScene.nextSceneId) {
            goToScene(currentScene.nextSceneId);
        }
    }, [currentScene, goToScene]);

    const handleChoice = useCallback((choice: Choice) => {
        // Track "no" responses
        if (choice.isNo) {
            setState(prev => ({
                ...prev,
                noCount: prev.noCount + 1,
                emotionalProgression: Math.max(0, prev.emotionalProgression - 10),
            }));
        }

        // Track "yes" responses - big emotional boost
        if (choice.isYes) {
            setState(prev => ({
                ...prev,
                emotionalProgression: Math.min(100, prev.emotionalProgression + 20),
            }));
        }

        goToScene(choice.nextSceneId);
    }, [goToScene]);

    const resetStory = useCallback(() => {
        setState({
            currentSceneId: 'intro-1',
            noCount: 0,
            visitedScenes: [],
            emotionalProgression: 0,
        });
        setHasStarted(false);
        setShowDialogueComplete(false);
        setShowFinalMessage(false);
    }, []);

    const progressPercentage = (state.visitedScenes.length / TOTAL_SCENES) * 100;

    const isHappyEnding = currentScene.id === 'celebration-final' ||
        (currentScene.id === 'celebration' && state.emotionalProgression > 50);

    return {
        state,
        currentScene,
        hasStarted,
        showDialogueComplete,
        showFinalMessage,
        progressPercentage,
        isHappyEnding,
        startStory,
        handleDialogueComplete,
        handleContinue,
        handleChoice,
        resetStory,
        goToScene,
    };
}
