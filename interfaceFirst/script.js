        const videoA = document.getElementById('videoA');
        const videoC = document.getElementById('videoC');
        const videoB = document.getElementById('videoB');


        const audioA = document.getElementById('audioA');
        const audioB = document.getElementById('audioB');
        const audioC = document.getElementById('audioC');

        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const loginForm = document.getElementById('loginForm');
        const successMessage = document.getElementById('successMessage');

        let typingTimeout;

        function playVideo(video) {
            hideAllVideos();
            video.style.display = 'block';
            video.play();
        }

        function hideAllVideos() {
            [videoA, videoC, videoB].forEach(video => {
                video.style.display = 'none';
                video.pause();
            });
        }


        document.getElementById('username').addEventListener('mouseover', () => {
            playVideo(videoC);
          });

        function handleTyping() {
            clearTimeout(typingTimeout);

            playVideo(videoA); // Play Video A instantly while typing

            typingTimeout = setTimeout(() => {
                playVideo(videoC); // Show Video C when typing stops
            }, 500); // 500ms after typing stops
        }

        usernameInput.addEventListener('input', handleTyping);
        passwordInput.addEventListener('input', handleTyping);

        loginForm.addEventListener('submit', (event) => {
            event.preventDefault(); 
            playVideo(videoB); // Show Video B on login button click
            loginForm.style.display = 'none'; 
            successMessage.style.display = 'block';
        });


// For Waittttttt video and Audio Sync
audioA.loop = true;
  videoC.addEventListener('play', () => {
    if (audioA.paused) audioA.play(); // Ensure audio plays when video starts
  });
  
//   videoC.addEventListener('pause', () => {
//     if (!audioA.paused) audioA.pause(); // Pause audio when video pauses
//   });
  
//   videoC.addEventListener('seeked', () => {
//     audioA.currentTime = videoC.currentTime; // Synchronize audio with video during seeking
//   });


 // They dont love you like I do

audioB.loop = true;
videoA.addEventListener('play', () => {
    if (audioB.paused) audioB.play(); // Ensure audio plays when video starts
  });
  
  videoA.addEventListener('pause', () => {
    if (!audioB.paused) audioB.pause(); // Pause audio when video pauses
  });
  videoA.addEventListener('seeked', () => {
    audioB.currentTime = videoA.currentTime; // Synchronize audio with video during seeking
  });


  document.getElementById('loginButton').addEventListener('click', () => {
    audioA.pause();
  });


// Bahahahhahaha video and audio sync
audioC.loop = true;

  videoB.addEventListener('play', () => {
    if (audioC.paused) audioC.play(); // Ensure audio plays when video starts
  });
  
  videoB.addEventListener('pause', () => {
    if (!audioC.paused) audioC.pause(); // Pause audio when video pauses
  });
  
//   videoB.addEventListener('seeked', () => {
//     audioC.currentTime = videoB.currentTime; // Synchronize audio with video during seeking
//   });