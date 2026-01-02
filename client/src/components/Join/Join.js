import React, { useState } from 'react';
import { Link } from "react-router-dom";
import './Join.css';

export default function Join() {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');

  const isDisabled = !name.trim() || !room.trim();
  const avatarLetter = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <div className="joinOuterContainer">
      <div className="joinInnerContainer fadeIn">

        {/* Avatar Preview */}
        <div className="avatarPreview">
          {avatarLetter}
        </div>

        <h1 className="heading">Join Chat</h1>

        <input
          placeholder="Your name"
          className="joinInput"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Room name"
          className="joinInput"
          type="text"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !isDisabled) {
              window.location.href = `/chat?name=${name}&room=${room}`;
            }
          }}
        />

        {/* Room Suggestions */}
        <div className="roomSuggestions">
          {['General', 'Developers', 'Friends'].map((r) => (
            <span key={r} onClick={() => setRoom(r)}>{r}</span>
          ))}
        </div>

        <Link
          onClick={(e) => isDisabled && e.preventDefault()}
          to={`/chat?name=${name}&room=${room}`}
        >
          <button className="button mt-20" disabled={isDisabled}>
            Join Now
          </button>
        </Link>

      </div>
    </div>
  );
}
