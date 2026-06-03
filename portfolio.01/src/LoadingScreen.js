// LoadingScreen.js

export function createLoadingScreen() {
  const loadingScreen = document.createElement('div');
  loadingScreen.className = 'loading-screen';
  loadingScreen.style.position = 'fixed';
  loadingScreen.style.top = '0';
  loadingScreen.style.left = '0';
  loadingScreen.style.width = '100%';
  loadingScreen.style.height = '100%';
  loadingScreen.style.backgroundColor = '#000000';
  loadingScreen.style.display = 'flex';
  loadingScreen.style.justifyContent = 'center';
  loadingScreen.style.alignItems = 'center';
  loadingScreen.style.zIndex = '9999';
  loadingScreen.style.cursor = 'none';

  const lottiePlayer = document.createElement('lottie-player');
  lottiePlayer.src = "https://lottie.host/e841ea3d-96f8-4c22-9cb9-5d62565e73d7/mg7IFMxwAI.json";
  lottiePlayer.background = "#000000";
  lottiePlayer.speed = "1";
  lottiePlayer.style.width = '300px';
  lottiePlayer.style.height = '300px';
  lottiePlayer.loop = true;
  lottiePlayer.autoplay = true;

  const loadingCursor = document.createElement('div');
  loadingCursor.className = 'loading-cursor';
  loadingCursor.style.position = 'fixed';
  loadingCursor.style.width = '10px';
  loadingCursor.style.height = '10px';
  loadingCursor.style.backgroundColor = 'white';
  loadingCursor.style.borderRadius = '50%';
  loadingCursor.style.pointerEvents = 'none';
  loadingCursor.style.zIndex = '10000';
  loadingCursor.style.transform = 'translate(-50%, -50%)';

  loadingScreen.appendChild(lottiePlayer);
  loadingScreen.appendChild(loadingCursor);

  // Update cursor position
  function updateCursorPosition(x, y) {
    loadingCursor.style.left = `${x}px`;
    loadingCursor.style.top = `${y}px`;
  }

  // Update cursor visibility
  function updateCursorVisibility(isVisible) {
    loadingCursor.style.opacity = isVisible ? '1' : '0';
  }

  // Add mousemove event listener to update cursor position
  document.addEventListener('mousemove', (e) => {
    updateCursorPosition(e.clientX, e.clientY);
    updateCursorVisibility(true);
  });

  // Add mouseleave event listener to hide cursor
  document.addEventListener('mouseleave', () => {
    updateCursorVisibility(false);
  });

  return loadingScreen;
}