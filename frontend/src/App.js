import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

function App() {
  const [username, setUsername] = useState('');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on('receiveMessage', (data) => {
      setMessages((prev) => [...prev, data]);
    });
    return () => socket.off('receiveMessage');
  }, []);

  const sendMessage = () => {
    if (username && input) {
      socket.emit('sendMessage', { username, text: input });
      setInput('');
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>Real-Time Chat App</h2>
      {!username ? (
        <div>
          <input
            placeholder="Enter your name"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ width: '100%', padding: 10, marginBottom: 16 }}
          />
        </div>
      ) : (
        <>
          <div style={{
            border: '1px solid #999', minHeight: 250, maxHeight: 350, overflowY: 'auto',
            marginBottom: 16, padding: 8, background: '#f9f9f9'
          }}>
            {messages.map((msg, idx) => (
              <div key={idx}>
                <b>{msg.username}:</b> {msg.text}
              </div>
            ))}
          </div>
          <input
            placeholder="Enter message"
            value={input}
            onChange={e => setInput(e.target.value)}
            style={{ width: '75%', padding: 8 }}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
          />
          <button onClick={sendMessage} style={{ padding: 8, marginLeft: 8 }}>Send</button>
        </>
      )}
    </div>
  );
}

export default App;
