import React, { Component, type ChangeEvent, type KeyboardEvent } from 'react';
import axios from 'axios';
import './Chatbot.css';

interface Message {
  sender: 'User' | 'AI';
  text: string;
  base64Image?: string;
}

interface ChatbotState {
  userInput: string;
  messages: Message[];
}

class Chatbot extends Component<{}, ChatbotState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      userInput: '',
      messages: [],
    };
  }

  handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    this.setState({ userInput: event.target.value });
  };

  handleKeyPress = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      this.sendMessage();
    }
  };

  sendMessage = () => {
    const question = this.state.userInput.trim();
    if (!question) return;

       const user = JSON.parse(localStorage.getItem('profile') || '{}');
    const userId = user.id; // or user.userId, depending on your user object

    this.setState((prevState) => ({
      messages: [...prevState.messages, { sender: 'User', text: question }],
      userInput: '',
    }));

    axios
      .post<{ answer: string; base64Image?: string }>('http://localhost:3001/chatbot', { question,userId })
      .then((response) => {
        // Support both text and image in the AI response
        this.setState((prevState) => ({
          messages: [
            ...prevState.messages,
            {
              sender: 'AI',
              text: response.data.answer,
              base64Image: response.data.base64Image, // undefined if not present
            },
          ],
        }));
      })
      .catch((error) => {
        const errorMsg = error.response?.data?.error || 'Something went wrong';
        this.setState((prevState) => ({
          messages: [
            ...prevState.messages,
            { sender: 'AI', text: 'Error: ' + errorMsg },
          ],
        }));
      });
  };

  render() {
    return (
      <div className="chat-fullscreen">
        <header className="chat-header">AI Chatbot</header>
        <main className="chat-main">
          <div className="chat-messages">
            {this.state.messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender === 'User' ? 'user' : 'ai'}`}
              >
                <span className="sender">{msg.sender}:</span>
                {/* Show image first if present */}
                {msg.base64Image && (
                  <img
                    src={`data:image/png;base64,${msg.base64Image}`}
                    alt="AI response"
                    style={{ maxWidth: '200px', display: 'block', margin: '8px 0' }}
                  />
                )}
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={this.state.userInput}
              onChange={this.handleInputChange}
              onKeyDown={this.handleKeyPress}
              placeholder="Type your question..."
            />
            <button onClick={this.sendMessage}>Send</button>
          </div>
        </main>
      </div>
    );
  }
}

export default Chatbot;
