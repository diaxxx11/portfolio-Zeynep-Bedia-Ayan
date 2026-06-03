import React, { useEffect, useRef } from 'react';
import './App.css';
import { createLoadingScreen } from './LoadingScreen';

function createVanillaApp() {
  let popupVisible = false;
  let projectPopupVisible = false;
  let selectedSection = null;
  let isLoading = true;
  let cursorPosition = { x: 0, y: 0 };
  let isOverPopup = false;
  let isCursorVisible = true;
  let isOverProject = false;

  function createCursorDot() {
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    const cursorText = document.createElement('span');
    cursorText.className = 'cursor-text';
    cursorText.textContent = 'View Details +';
    cursorDot.appendChild(cursorText);
    return cursorDot;
  }

  function createHeader() {
    const header = document.createElement('header');
    
    const nav = document.createElement('nav');
    ['About', 'Projects', 'Skills', 'Contact'].forEach(item => {
      const link = document.createElement('a');
      link.href = '#';
      link.textContent = item;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        selectedSection = item.toLowerCase();
        showPopup();
      });
      nav.appendChild(link);
    });

    const socialLinks = document.createElement('div');
    socialLinks.className = 'social-links';
    ['LinkedIn', 'GitHub'].forEach(site => {
      const link = document.createElement('a');
      link.href = site === 'LinkedIn' ? 'http://www.linkedin.com/in/zeynepbediaayan' : 'https://github.com/diaxxx11';
      link.textContent = site;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      socialLinks.appendChild(link);
    });

    const emailLink = document.createElement('a');
    emailLink.href = 'mailto:zeynep.ayan@navlungo.com';
    emailLink.textContent = 'zeynep.ayan@navlungo.com';

    header.appendChild(nav);
    header.appendChild(socialLinks);
    header.appendChild(emailLink);
    return header;
  }

  function createMain() {
    const main = document.createElement('main');
    
    const h1 = document.createElement('h1');
    const firstName = document.createElement('span');
    firstName.className = 'first-name';
    firstName.textContent = 'Zeynep';
    const lastName = document.createElement('span');
    lastName.className = 'last-name';
    lastName.textContent = 'Ayan';
    h1.appendChild(firstName);
    h1.appendChild(lastName);

    const animationContainer = document.createElement('div');
    animationContainer.id = 'animation-container';
    const lottiePlayer = document.createElement('lottie-player');
    lottiePlayer.src = "https://lottie.host/cbb4303e-e782-4b3e-8e39-74668c8c903c/GDhIo6QfaH.json";
    lottiePlayer.background = "transparent";
    lottiePlayer.speed = "1";
    lottiePlayer.style.width = '100%';
    lottiePlayer.style.height = '100%';
    lottiePlayer.style.filter = 'grayscale(100%)';
    lottiePlayer.loop = true;
    lottiePlayer.autoplay = true;
    animationContainer.appendChild(lottiePlayer);

    main.appendChild(h1);
    main.appendChild(animationContainer);
    return main;
  }

  function createFooter() {
    const footer = document.createElement('footer');
    const p = document.createElement('p');
    p.textContent = '© 2024 Zeynep Ayan. All rights reserved.';
    footer.appendChild(p);
    return footer;
  }

  function createPopup() {
    const popupOverlay = document.createElement('div');
    popupOverlay.id = 'popup-overlay';
    popupOverlay.className = 'hidden';
  
    const popupContent = document.createElement('div');
    popupContent.id = 'popup-content';

    const closeButton = document.createElement('button');
    closeButton.textContent = '✖';
    closeButton.className = 'close-button';
    closeButton.addEventListener('click', hidePopup);
    closeButton.addEventListener('mouseenter', () => {
      isOverProject = true;
      updateCursorExpand('Close +');
    });
    closeButton.addEventListener('mouseleave', ()=> {
      isOverProject = false;
      updateCursorExpand();
    });
    popupContent.appendChild(closeButton);
  
    popupOverlay.appendChild(popupContent);
    popupOverlay.addEventListener('click', (e) => {
      if (e.target === popupOverlay) {
        hidePopup();
      }
    });
    
    return popupOverlay;
  }
  


  function createProjectDetailPopup() {
    const projectPopupOverlay = document.createElement('div');
    projectPopupOverlay.id = 'project-popup-overlay';
    projectPopupOverlay.className = 'hidden';
  
    const projectPopupContent = document.createElement('div');
    projectPopupContent.id = 'project-popup-content';
  
    const closeButton = document.createElement('button');
    closeButton.textContent = '✖';
    closeButton.className = 'close-button';
    closeButton.addEventListener('click', hideProjectPopup);
    closeButton.addEventListener('mouseenter', () => {
      isOverProject = true;
      updateCursorExpand('Go Back +');
    });
    closeButton.addEventListener('mouseleave', () => {
      isOverProject = false;
      updateCursorExpand();
    });
    projectPopupContent.appendChild(closeButton);
  
    projectPopupOverlay.appendChild(projectPopupContent);
    projectPopupOverlay.addEventListener('click', (e) => {
      if(e.target === projectPopupOverlay) {
        hideProjectPopup();
      }
    });
  
    return projectPopupOverlay;
  }

  function showPopup() {
    const popupOverlay = document.getElementById('popup-overlay');
    const popupContent = document.getElementById('popup-content');
    popupContent.addEventListener('click', (e) => e.stopPropagation());
    popupContent.innerHTML = '';
    
    const closeButton = document.createElement('button');
    closeButton.textContent = '✖';
    closeButton.addEventListener('click', hidePopup);
    closeButton.addEventListener('mouseenter', () => {
      isOverProject = true;
      updateCursorExpand('Close +');
    });
    closeButton.addEventListener('mouseleave', () => {
      isOverProject = false;
      updateCursorExpand();
    });
    popupContent.appendChild(closeButton);

    let content;
    switch(selectedSection) {
      case 'about':
        content = `
          <h2>About</h2>
          <ul>
          <li>Intern Software Engineer at Navlungo, leveraging my Computer Engineering degree from Beykoz University. </li>
          <li>Focused on JavaScript, C++, Python, and API integrations, with a growing passion in frontend development. </li>
          <li>Proactive and detail-oriented, I bring a practical approach to problem-solving. </li>
          <li>Fluent in Turkish, English, and Korean, I work effectively in diverse environments. </li>
          <li>Years of debate experience have sharpened my critical thinking and communication skills. </li>
          <li>My passion for travel broadens my perspective, contributing to innovative tech solutions. Committed to continuous learning and delivering high-quality results through meticulous attention to detail and hands-on problem-solving.</li>
          <ul>
        `;
        break;
      case 'projects':
        content = `
           <h2>Projects</h2>
         <div class="project-item">
           <h3 id="project-1">DoraList</h3>
            <p>DoraList Music Explorer and Converter</p>
          </div>
        `;
        break;
      case 'skills':
        content = `
          <h2>Skills</h2>
          <ul>
            <li>JavaScript</li>
            <li>HTML & CSS</li>
            <li>C++</li>
            <li>Python</li>
            <li>React</li>
            <li>Object-oriented programming and data structures</li>
          </ul>
        `;
        break;
      case 'contact':
        content = `
          <h2>Contact</h2>
          <p>Email: <a href="mailto:zeynep.ayan@navlungo.com" class="contact-link" data-type="email">zeynep.ayan@navlungo.com</a></p>
          <p>LinkedIn: <a href="http://www.linkedin.com/in/zeynepbediaayan" target="_blank" rel="noopener noreferrer" class="contact-link" data-type="linkedin">Profile</a></p>
          <p>GitHub: <a href="https://github.com/diaxxx11" target="_blank" rel="noopener noreferrer" class="contact-link" data-type="github">Profile</a></p>
        `;
        break;
      default:
        content = '<p>Section not found</p>';
    }
    
    popupContent.insertAdjacentHTML('beforeend', content);
    popupOverlay.classList.remove('hidden');
    popupVisible = true;
    isOverPopup = true;
    updateCursorColor();

    if (selectedSection === 'projects') {
      const projectTitle = document.getElementById('project-1');
      projectTitle.addEventListener('mouseenter', () => {
        isOverProject = true;
        updateCursorExpand('View Details +');
      });
      projectTitle.addEventListener('mouseleave', () => {
        isOverProject = false;
        updateCursorExpand();
      });
      projectTitle.addEventListener('click', showProjectPopup);
    } else if (selectedSection === 'contact') {
      const contactLinks = document.querySelectorAll('.contact-link');
      contactLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
          isOverProject = true;
          const type = link.getAttribute('data-type');
          const text = type === 'email' ? 'Send Mail +' : 'Visit +';
          updateCursorExpand(text);
        });
        link.addEventListener('mouseleave', () => {
          isOverProject = false;
          updateCursorExpand();
        });
      });
    }
  }

  function hidePopup() {
    const popupOverlay = document.getElementById('popup-overlay');
    popupOverlay.classList.add('hidden');
    popupVisible = false;
    isOverPopup = false;
    updateCursorColor();
  }

  function showProjectPopup(e) {
    const cursorDot = document.querySelector('.cursor-dot');
    const rect = cursorDot.getBoundingClientRect();
    const startX = rect.left;
    const startY = rect.top;
    const endX = window.innerWidth / 2;
    const endY = window.innerHeight / 2;

    const projectPopupOverlay = document.getElementById('project-popup-overlay');
    const projectPopupContent = document.getElementById('project-popup-content');
    projectPopupContent.addEventListener('click', (e) => e.stopPropagation());
    projectPopupContent.innerHTML = '';
    
    const closeButton = document.createElement('button');
    closeButton.textContent = '✖';
    closeButton.className = 'close-button';
    closeButton.addEventListener('click', hideProjectPopup);
    closeButton.addEventListener('mouseenter', () => {
      isOverProject = true;
      updateCursorExpand('Go Back +');
    });
    closeButton.addEventListener('mouseleave', () => {
      isOverProject = false;
      updateCursorExpand();
    });
    projectPopupContent.appendChild(closeButton);

    const content = `
      <h2>DoraList Music Explorer and Converter</h2>
      <p>In this web project, the user logs in with their Spotify and Google account. They can view and access their Spotify library and DoraList generates a new recommended playlist of the selected playlist and adds it to their library. The user can also convert any YouTube playlist to their Spotify library.</p>
      <h3>Technologies Used</h3>
      <ul>
        <li>Python</li>
        <li>CSS & HTML</li>
        <li>Google Cloud</li>
        <li>Spotify API</li>
        <li>Google API</li>
      </ul>
      <h3>Key Features</h3>
      <ul>
        <li>Responsive design for cross-device compatibility</li>
        <li>User authentication and role-based access control</li>
      </ul>
    `;
    
    projectPopupContent.insertAdjacentHTML('beforeend', content);
    projectPopupOverlay.style.transition = 'none';
    projectPopupOverlay.style.left = `${startX}px`;
    projectPopupOverlay.style.top = `${startY}px`;
    projectPopupOverlay.style.width = '10px';
    projectPopupOverlay.style.height = '10px';
    projectPopupOverlay.classList.remove('hidden');

    setTimeout(() => {
      projectPopupOverlay.style.transition = 'all 0.3s ease-in-out';
      projectPopupOverlay.style.left = `${endX}px`;
      projectPopupOverlay.style.top = `${endY}px`;
      projectPopupOverlay.style.width = '80%';
      projectPopupOverlay.style.height = '80%';
      projectPopupOverlay.style.transform = 'translate(-50%, -50%)';
    }, 50);

    projectPopupVisible = true;
    isOverPopup = true;
    updateCursorColor();
  }

  function hideProjectPopup() {
    const projectPopupOverlay = document.getElementById('project-popup-overlay');
    projectPopupOverlay.classList.add('hidden');
    projectPopupVisible = false;
    // isOverPopup = popupVisible; 
    // updateCursorColor();

    const popupOverlay = document.getElementById('popup-overlay');
    if (popupOverlay) {
      popupOverlay.style.filter = 'none';
      popupOverlay.classList.remove('hidden');
    }

    const popupContent = document.getElementById('popup-content');
    if(popupContent) {
      popupContent.style.display = 'block';
    }

    // selectedSection = 'projects';
    // showPopup();

    // popupVisible = true;
    isOverPopup = true;
    updateCursorColor();
  }

  function handleMouseMove(e) {
    cursorPosition = { x: e.clientX, y: e.clientY };
    const cursorDot = document.querySelector('.cursor-dot');
    if (cursorDot) {
      cursorDot.style.left = `${cursorPosition.x}px`;
      cursorDot.style.top = `${cursorPosition.y}px`;
    }
    isCursorVisible = true;
    updateCursorVisibility();
  }

  function handleMouseEnter() {
    isCursorVisible = true;
    updateCursorVisibility();
  }

  function handleMouseLeave() {
    isCursorVisible = false;
    updateCursorVisibility();
  }

  function updateCursorVisibility() {
    const cursorDot = document.querySelector('.cursor-dot');
    if (cursorDot) {
      cursorDot.style.opacity = isCursorVisible ? '1' : '0';
    }
  }

  function updateCursorColor() {
    const cursorDot = document.querySelector('.cursor-dot');
    if (cursorDot) {
      cursorDot.style.backgroundColor = isLoading || isOverPopup || projectPopupVisible ? '#FFFFFF' : '#000000';
      cursorDot.style.color = isLoading || isOverPopup || projectPopupVisible ? '#000000' : '#FFFFFF';
    }
  }

  function updateCursorExpand(text = '') {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorText = cursorDot.querySelector('.cursor-text');
    if (cursorDot) {
      if (isOverProject) {
        cursorDot.classList.add('expanded');
        cursorText.textContent = text;
      } else {
        cursorDot.classList.remove('expanded');
        cursorText.textContent = 'View Details +';
      }
    }
  }


  function init(container) {
    const loadingScreen = createLoadingScreen();
    container.appendChild(loadingScreen);

    const app = document.createElement('div');
    app.id = 'app';

    const cursorDot = createCursorDot();
    document.body.appendChild(cursorDot); 

    app.appendChild(createHeader());
    app.appendChild(createMain());
    app.appendChild(createFooter());
    app.appendChild(createPopup());
    app.appendChild(createProjectDetailPopup());

    container.appendChild(app);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    updateCursorColor(); // Set initial cursor color

    setTimeout(() => {
      isLoading = false;
      container.removeChild(loadingScreen);
      app.style.display = 'flex';
      updateCursorColor(); // Update cursor color after loading
    }, 3000);

    // Return the cleanup function
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }

  return { init };
}

function App() {
  const containerRef = useRef(null);
  
  useEffect(() => {
    if (containerRef.current) {
      const vanillaApp = createVanillaApp();
      const cleanup = vanillaApp.init(containerRef.current);
      
      return cleanup;
    }
  }, []);

  return <div ref={containerRef}></div>;
}

export default App;