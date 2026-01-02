import React from 'react';
import onlineIcon from '../../icons/onlineIcon.png';
import closeIcon from '../../icons/closeIcon.png';

import './InfoBar.css';

const InfoBar = ({ room, usersCount = 0 }) => {

  const handleLeave = () => {
    const confirmLeave = window.confirm('Are you sure you want to leave the chat?');
    if (confirmLeave) {
      window.location.href = '/';
    }
  };

  return (
    <div className="infoBar">
      {/* Left Section */}
      <div className="leftInnerContainer">
        <div className="statusDot"></div>
        <img className="onlineIcon" src={onlineIcon} alt="online icon" />
        <div className="roomInfo">
          <h3>{room}</h3>
          <span>{usersCount} online</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="rightInnerContainer">
        <button className="iconButton" title="Leave Chat" onClick={handleLeave}>
          <img src={closeIcon} alt="leave" />
        </button>
      </div>
    </div>
  );
};

export default InfoBar;
