import { useState } from "react";
import "./Chatbot.css"; // estilos separados

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Olá! Sou o assistente de descarte consciente de Barueri. Como posso ajudar?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!input.trim()) return;

    // adiciona a mensagem do usuário
    const userMsg = { sender: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Chama seu backend/LLM — altere para seu endpoint real
      const res = await fetch("http://localhost:8080/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();

      // adiciona resposta do bot
      const botMsg = { sender: "bot", text: data.reply || "Desculpe, não consegui entender." };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      setMessages(prev => [...prev, { sender: "bot", text: "Erro ao conectar com o servidor." }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyPress(e) {
    if (e.key === "Enter") sendMessage();
  }

  return (
    <div className="chatbot-container">
      <div className="chat-window">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        {loading && <div className="message bot">Digitando...</div>}
      </div>
      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Digite sua pergunta..."
        />
        <button onClick={sendMessage}>Enviar</button>
      </div>
    </div>
  );
}
