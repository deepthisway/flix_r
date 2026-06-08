'use client';

export function useSound() {
  const playSound = (soundName: 'tudum' | 'correct' | 'wrong' | 'success') => {
    // Prevent server-side rendering execution errors
    if (typeof window === 'undefined') return;

    const audio = new Audio(`/sounds/${soundName}.mp3`);
    
    // Set customized comfort volumes per sound effect
    if (soundName === 'tudum') audio.volume = 0.6;
    if (soundName === 'correct') audio.volume = 0.4;
    if (soundName === 'wrong') audio.volume = 0.3;
    if (soundName === 'success') audio.volume = 0.5;

    audio.play().catch((error) => {
      // Gracefully catch browser autplay block restrictions
      console.log("Audio playback paused until first user interaction:", error);
    });
  };

  return { playSound };
}