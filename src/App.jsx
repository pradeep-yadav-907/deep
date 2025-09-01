import { useState } from "react";
import "./App.css";

function App() {
  const [userMessage, setUserMessage] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [listening, setListening] = useState(false);

  const handleAskAI = async () => {
    if (!userMessage.trim()) return;

    const response = await fetch("http://localhost:5000/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
    });

    const data = await response.json();
    setAiReply(data.reply);
  };

  // 🎤 Speech Recognition
  const handleMic = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser!");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setUserMessage(transcript);
    };
  };

  return (
    <div className="app-container">
      {/* AI Image */}
      <img src="https://www.shutterstock.com/image-photo/digital-brain-circuit-ai-cocept-600nw-2498421665.jpg" alt="AI Assistant" className="ai-image" />

      {/* Welcome Text */}
      <h2 className="intro-text">
        I'm <span className="highlight">Deep</span>, Your Advanced Virtual Assistant
      </h2>
      <h3 className="username-text">Hello, Pradeep</h3>

      {/* Input + Mic */}
      <div className="input-container">
        <input
          type="text"
          value={userMessage}
          onChange={(e) => setUserMessage(e.target.value)}
          placeholder="Ask me anything..."
        />
        <button onClick={handleAskAI} className="btn">Click here</button>
        <button onClick={handleMic} className="mic-btn">
          🎤 {listening ? "Listening..." : ""}
        </button>
      </div>

      {/* AI Reply */}
      {aiReply && (
        <div className="reply-box">
          <strong>Deep:</strong> {aiReply}
        </div>
      )}
    </div>
  );
}

export default App;
