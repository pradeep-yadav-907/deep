export default function ChatWindow({ messages }) {
    return (
        <div className="chat-window">
            {messages.map((msg, i) => (
                <div
                    key={i}
                    className={`message ${msg.sender === "user" ? "user" : "ai"}`}
                >
                    {msg.text}
                </div>
            ))}
        </div>
    );
}
