// Check for browser support
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  document.getElementById('status').textContent = 'Speech Recognition is not supported in this browser. Please use Chrome or Edge.';
  document.getElementById('startBtn').disabled = true;
} else {
  // Initialize speech recognition
  const recognition = new SpeechRecognition();

  // Configure recognition settings
  recognition.continuous = true; // Keep recognizing
  recognition.interimResults = true; // Show partial results
  recognition.lang = 'en-US'; // Set language to English

  const startBtn = document.getElementById('startBtn');
  const transcriptDiv = document.getElementById('transcript');
  const statusDiv = document.getElementById('status');

  let isListening = false;
  let finalTranscript = '';

  // Start/Stop button click handler
  startBtn.addEventListener('click', () => {
    if (isListening) {
      recognition.stop();
      isListening = false;
      startBtn.textContent = 'Start Listening';
      startBtn.classList.remove('listening');
      statusDiv.textContent = 'Stopped listening';
    } else {
      recognition.start();
      isListening = true;
      startBtn.textContent = 'Stop Listening';
      startBtn.classList.add('listening');
      statusDiv.textContent = 'Listening... Speak now!';
    }
  });

  // Handle speech recognition results
  recognition.onresult = (event) => {
    let interimTranscript = '';

    // Process all results
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;

      if (event.results[i].isFinal) {
        finalTranscript += transcript + ' ';
      } else {
        interimTranscript += transcript;
      }
    }

    // Display both final and interim results
    transcriptDiv.innerHTML =
      '<span class="final">' + finalTranscript + '</span>' +
      '<span class="interim">' + interimTranscript + '</span>';
  };

  // Handle recognition end
  recognition.onend = () => {
    if (isListening) {
      // Restart if it was still supposed to be listening
      recognition.start();
    }
  };

  // Handle errors
  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    statusDiv.textContent = 'Error: ' + event.error;

    if (event.error === 'no-speech') {
      statusDiv.textContent = 'No speech detected. Please try again.';
    } else if (event.error === 'not-allowed') {
      statusDiv.textContent = 'Microphone access denied. Please allow microphone access.';
      isListening = false;
      startBtn.textContent = 'Start Listening';
      startBtn.classList.remove('listening');
    }
  };
}
