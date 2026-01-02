import React from 'react';
import './TextContainer.css';

const TextContainer = ({ users }) => {
  return (
    <div className="textContainer">
      
      {/* Header */}
      <div className="sidebarHeader">
        <h2>Online Users</h2>
        <span className="count">{users ? users.length : 0}</span>
      </div>

      {/* Users List */}
      <div className="usersList">
        {users && users.length > 0 ? (
          users.map(({ name }) => (
            <div key={name} className="userItem">
              
              {/* Avatar */}
              <div className="avatar">
                {name.charAt(0).toUpperCase()}
                <span className="statusDot"></span>
              </div>

              {/* Name */}
              <span className="username">{name}</span>
            </div>
          ))
        ) : (
          <p className="noUsers">No one is online</p>
        )}
      </div>

    </div>
  );
};

export default TextContainer;
