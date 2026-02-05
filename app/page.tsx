'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCallback, useState } from 'react';
import { useStoryState } from './hooks/useStoryState';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import AnimatedBackground from './components/AnimatedBackground';
import StartScreen from './components/StartScreen';
import ChapterTitle from './components/ChapterTitle';
import DialogueBubble from './components/DialogueBubble';
import ChoiceButtons from './components/ChoiceButtons';
import ContinueButton from './components/ContinueButton';
import StoryProgress from './components/StoryProgress';
import FinalMessageCard from './components/FinalMessageCard';
import EndingPage from './components/EndingPage';
import MusicControl from './components/MusicControl';

export default function ValentineStory() {
  const {
    state,
    currentScene,
    hasStarted,
    showDialogueComplete,
    showFinalMessage,
    isHappyEnding,
    startStory,
    handleDialogueComplete,
    handleContinue,
    handleChoice,
    resetStory,
  } = useStoryState();

  const {
    isPlaying,
    isMuted,
    play,
    pause,
    toggle,
    toggleMute,
  } = useBackgroundMusic();

  const [showEndingPage, setShowEndingPage] = useState(false);

  const handleStart = useCallback(() => {
    startStory();
    play();
  }, [startStory, play]);

  const handleFinalMessageDismiss = useCallback(() => {
    setShowEndingPage(true);
  }, []);

  const handleRestart = useCallback(() => {
    setShowEndingPage(false);
    resetStory();
    pause();
  }, [resetStory, pause]);

  // Text-based emotional state
  const getEmotionalText = () => {
    if (state.emotionalProgression >= 80) return 'Full of love';
    if (state.emotionalProgression >= 50) return 'Getting warmer';
    if (state.emotionalProgression >= 20) return 'A gentle spark';
    return 'The journey begins';
  };

  return (
    <main className="min-h-dvh flex flex-col relative overflow-hidden">
      {/* Background */}
      <AnimatedBackground
        type={currentScene.background}
        emotionalProgression={state.emotionalProgression}
      />

      {/* Music Control */}
      {hasStarted && !showEndingPage && (
        <MusicControl
          isPlaying={isPlaying}
          isMuted={isMuted}
          onToggle={toggle}
          onToggleMute={toggleMute}
        />
      )}

      {/* Start Screen */}
      <StartScreen
        show={!hasStarted}
        onStart={handleStart}
      />

      {/* Story Content */}
      <AnimatePresence mode="wait">
        {hasStarted && !showEndingPage && (
          <motion.div
            key="story-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex flex-col relative z-10"
          >
            {/* Progress */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="pt-16 pb-4"
            >
              <StoryProgress
                current={state.visitedScenes.length}
                total={25}
              />
            </motion.div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col justify-center items-center px-4 py-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScene.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="w-full max-w-lg mx-auto flex flex-col items-center gap-6"
                >
                  {/* Chapter */}
                  <ChapterTitle
                    chapter={currentScene.chapter}
                    title={currentScene.chapterTitle}
                    image={currentScene.image}
                    show={!!currentScene.chapter}
                  />

                  {/* Dialogue */}
                  <DialogueBubble
                    lines={currentScene.dialogues}
                    onComplete={handleDialogueComplete}
                    emotion={currentScene.emotion}
                  />

                  {/* Actions */}
                  <AnimatePresence mode="wait">
                    {showDialogueComplete && (
                      <motion.div
                        key="actions"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                        className="w-full"
                      >
                        {currentScene.choices ? (
                          <ChoiceButtons
                            choices={currentScene.choices}
                            onChoice={handleChoice}
                          />
                        ) : (
                          <div className="flex justify-center">
                            <ContinueButton
                              onClick={handleContinue}
                              show={true}
                              label={currentScene.isFinalScene ? "See Ending" : "Continue"}
                            />
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Emotional indicator - text based */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="pb-8 flex justify-center"
            >
              <span
                className="text-xs text-white/40 tracking-wide"
                style={{ fontFamily: "var(--font-quicksand), 'Quicksand', sans-serif" }}
              >
                {getEmotionalText()}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final Message Dialog */}
      <FinalMessageCard
        message={currentScene.finalMessage || ''}
        show={showFinalMessage && !showEndingPage}
        isHappyEnding={isHappyEnding}
        onDismiss={handleFinalMessageDismiss}
      />

      {/* Ending Page */}
      <EndingPage
        show={showEndingPage}
        isHappyEnding={isHappyEnding}
        onRestart={handleRestart}
      />
    </main>
  );
}
