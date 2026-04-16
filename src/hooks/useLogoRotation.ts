import { useState, useEffect } from 'react';

// Array of all 15 logo variations
const LOGOS = [
  '/logos/logo_01_ghost.png',
  '/logos/logo_02_inkdrop.png',
  '/logos/logo_03_quill.png',
  '/logos/logo_04_book.png',
  '/logos/logo_05_raven.png',
  '/logos/logo_06_candle.png',
  '/logos/logo_07_key.png',
  '/logos/logo_08_mask.png',
  '/logos/logo_09_hourglass.png',
  '/logos/logo_10_crystal.png',
  '/logos/logo_11_moon.png',
  '/logos/logo_12_scroll.png',
  '/logos/logo_13_owl.png',
  '/logos/logo_14_rose.png',
  '/logos/logo_15_compass.png',
];

// Generate a consistent random index based on session
// This ensures the same logo is used across watermark, header, and favicon
const getSessionLogoIndex = (): number => {
  // Check if we already have a stored index for this session
  const storedIndex = sessionStorage.getItem('fantom_logo_index');
  if (storedIndex !== null) {
    return parseInt(storedIndex, 10);
  }
  
  // Generate a random index
  const randomIndex = Math.floor(Math.random() * LOGOS.length);
  sessionStorage.setItem('fantom_logo_index', randomIndex.toString());
  return randomIndex;
};

export const useLogoRotation = () => {
  const [currentLogo, setCurrentLogo] = useState<string>(LOGOS[0]);
  const [logoIndex, setLogoIndex] = useState<number>(0);

  useEffect(() => {
    // Get or generate the session logo index
    const index = getSessionLogoIndex();
    setLogoIndex(index);
    setCurrentLogo(LOGOS[index]);
    
    // Update favicon
    const favicon = document.getElementById('favicon') as HTMLLinkElement;
    const appleTouchIcon = document.getElementById('apple-touch-icon') as HTMLLinkElement;
    
    if (favicon) {
      favicon.href = LOGOS[index];
    }
    if (appleTouchIcon) {
      appleTouchIcon.href = LOGOS[index];
    }
  }, []);

  // Function to manually rotate to next logo (if needed)
  const rotateLogo = () => {
    const nextIndex = (logoIndex + 1) % LOGOS.length;
    setLogoIndex(nextIndex);
    setCurrentLogo(LOGOS[nextIndex]);
    sessionStorage.setItem('fantom_logo_index', nextIndex.toString());
    
    // Update favicon
    const favicon = document.getElementById('favicon') as HTMLLinkElement;
    const appleTouchIcon = document.getElementById('apple-touch-icon') as HTMLLinkElement;
    
    if (favicon) {
      favicon.href = LOGOS[nextIndex];
    }
    if (appleTouchIcon) {
      appleTouchIcon.href = LOGOS[nextIndex];
    }
  };

  return { currentLogo, logoIndex, rotateLogo, allLogos: LOGOS };
};

export default useLogoRotation;