import React, { useState } from 'react';
import './Input.css';

const emojis = ['😀', '😂', '😍', '😎', '🔥', '❤️', '👍', '🎉'];

const Input = ({ message, setMessage, sendMessage, onTyping }) => {
  const [showEmojis, setShowEmojis] = useState(false);

  // Handle keyboard events
  const handleKeyDown = (e) => {
    // Enter = send
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (message.trim()) {
        sendMessage(e);
      }
    }
  };

  // Add emoji to message
  const addEmoji = (emoji) => {
    setMessage(message + emoji);
    setShowEmojis(false);
  };

  return (
    <div className="inputWrapper">
      {/* Emoji Picker */}
      {showEmojis && (
        <div className="emojiPicker">
          {emojis.map((emoji) => (
            <span
              key={emoji}
              onClick={() => addEmoji(emoji)}
            >
              {emoji}
            </span>
          ))}
        </div>
      )}

      <form className="form">
        {/* Emoji Button */}
        <button
          type="button"
          className="emojiButton"
          onClick={() => setShowEmojis(!showEmojis)}
        >
          😊
        </button>

        {/* Message Input */}
        <textarea
          className="input"
          placeholder="Type a message..."
          value={message}
          rows={1}
          onChange={(e) => {
            setMessage(e.target.value);
            onTyping && onTyping();
          }}
          onKeyDown={handleKeyDown}
        />

        {/* Send Button */}
        <button
          className="sendButton"
          disabled={!message.trim()}
          onClick={(e) => sendMessage(e)}
        >
          ➤
        </button>
      </form>
    </div>
  );
};

export default Input;

