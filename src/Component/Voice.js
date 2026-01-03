import React, { useState, useEffect } from 'react';
import annyang from 'annyang';

const VoiceControlledComponent = () => {
  const [voiceCommand, setVoiceCommand] = useState('');

  useEffect(() => {
    // Initialize annyang
    if (annyang) {
      // Define voice commands
      var commands = {
        'hello': () => {
          setVoiceCommand('Hello');
          console.log("Hello");
        },
        'goodbye': () => {
          setVoiceCommand('Goodbye');
          console.log("goodBYE");
        },
        'Modi': () => {
          setVoiceCommand('Modi');
          console.log("Modi");+
        },
        'sport': () => {
          setVoiceCommand('sport');
          console.log("sport");
        },
        'general': () => {
          setVoiceCommand('general');
          console.log("general");
        },
        // Add more commands as needed
      };

      
      // Add commands to annyang
      annyang.addCommands(commands);
  // Start listening
  annyang.start();
}

// Clean up on component unmount
return () => {
  if (annyang) {
    annyang.abort();
  }
};
}, []);

return (
<div>
  <p>Voice Command: {voiceCommand}</p>
</div>
);
};

export default VoiceControlledComponent;