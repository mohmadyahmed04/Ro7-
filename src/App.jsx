import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import GrainOverlay from './components/GrainOverlay';
import AudioController from './components/AudioController';
import Scene1Beginning from './components/Scene1Beginning';
import Scene2Journey from './components/Scene2Journey';
import Scene3FavoritePerson from './components/Scene3FavoritePerson';
import Scene4Letter from './components/Scene4Letter';
import Scene5Chapter22 from './components/Scene5Chapter22';
import Scene6SecondBirthday from './components/Scene6SecondBirthday';
import Scene7Future from './components/Scene7Future';

const STORAGE_KEY = 'noi_invitation_accepted';

export default function App() {
  const [currentScene, setCurrentScene] = useState(1);
  const [isAudioAllowed, setIsAudioAllowed] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [invitationAccepted, setInvitationAccepted] = useState(false);

  // Check LocalStorage on initial load
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'true') {
        setInvitationAccepted(true);
      }
    } catch (e) {
      console.warn('LocalStorage unavailable:', e);
    }
  }, []);

  // Scene 1 user interaction starts music & advances to Scene 2
  const handleStartExperience = () => {
    setIsAudioAllowed(true);
    setIsMuted(false);
    setCurrentScene(2);
  };

  const handleNextScene = () => {
    setCurrentScene((prev) => Math.min(prev + 1, 7));
  };

  const handleAcceptInvitation = () => {
    setInvitationAccepted(true);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch (e) {
      console.warn('Could not write to LocalStorage:', e);
    }
    setCurrentScene(7);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentScene(1);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen w-full bg-midnight text-ivory font-sans overflow-x-hidden">
      {/* 35mm Analog Film Grain & Soft Vignette */}
      <GrainOverlay />

      {/* Floating Audio Controller (Active after Scene 1) */}
      <AudioController
        isAudioAllowed={isAudioAllowed}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Seamless Scene Transition Container */}
      <main className="relative w-full min-h-screen">
        <AnimatePresence mode="wait">
          {currentScene === 1 && (
            <Scene1Beginning key="scene-1" onStart={handleStartExperience} />
          )}

          {currentScene === 2 && (
            <Scene2Journey key="scene-2" onNext={handleNextScene} />
          )}

          {currentScene === 3 && (
            <Scene3FavoritePerson key="scene-3" onNext={handleNextScene} />
          )}

          {currentScene === 4 && (
            <Scene4Letter key="scene-4" onNext={handleNextScene} />
          )}

          {currentScene === 5 && (
            <Scene5Chapter22 key="scene-5" onNext={handleNextScene} />
          )}

          {currentScene === 6 && (
            <Scene6SecondBirthday
              key="scene-6"
              onAccept={handleAcceptInvitation}
            />
          )}

          {currentScene === 7 && (
            <Scene7Future key="scene-7" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
