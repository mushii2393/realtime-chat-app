import React from 'react';
import ReactEmoji from 'react-emoji';
import './Message.css';

const Message = ({ message: { text, user, time }, name }) => {
  const trimmedName = name.trim().toLowerCase();
  const isSentByCurrentUser = user === trimmedName;

  const avatarLetter = user ? user.charAt(0).toUpperCase() : '?';
  const messageTime = time || new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    isSentByCurrentUser ? (
      <div className="messageContainer justifyEnd">
        <div className="messageContent alignEnd">
          <div className="messageBox backgroundBlue">
            <p className="messageText">{ReactEmoji.emojify(text)}</p>
          </div>
          <span className="sentText">{messageTime}</span>
        </div>
        <div className="avatar">{avatarLetter}</div>
      </div>
    ) : (
      <div className="messageContainer justifyStart">
        <div className="avatar">{avatarLetter}</div>
        <div className="messageContent alignStart">
          <div className="messageBox backgroundLight">
            <p className="messageText">{ReactEmoji.emojify(text)}</p>
          </div>
          <span className="sentText">{user} • {messageTime}</span>
        </div>
      </div>
    )
  );
};

export default Message;
