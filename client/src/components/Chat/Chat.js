import React, { useState, useEffect } from "react";
import queryString from 'query-string';
import io from "socket.io-client";

import TextContainer from '../TextContainer/TextContainer';
import Messages from '../Messages/Messages';
import InfoBar from '../InfoBar/InfoBar';
import Input from '../Input/Input';

import './Chat.css';

const ENDPOINT = 'https://project-chat-application.herokuapp.com/';
let socket;

const Chat = ({ location }) => {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [typingUser, setTypingUser] = useState('');
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const { name, room } = queryString.parse(location.search);

    socket = io(ENDPOINT);
    setConnected(true);

    setRoom(room);
    setName(name);

    socket.emit('join', { name, room }, (error) => {
      if (error) alert(error);
    });

    return () => {
      socket.disconnect();
      socket.off();
    };
  }, [location.search]);

  useEffect(() => {
    socket.on('message', (message) => {
      setMessages((msgs) => [...msgs, message]);
    });

    socket.on('roomData', ({ users }) => {
      setUsers(users);
    });

    socket.on('typing', ({ user }) => {
      setTypingUser(user);
      setTimeout(() => setTypingUser(''), 1500);
    });
  }, []);

  const sendMessage = (event) => {
    event.preventDefault();
    if (message.trim()) {
      socket.emit('sendMessage', message, () => setMessage(''));
    }
  };

  const handleTyping = () => {
    socket.emit('typing', { room, user: name });
  };

  return (
    <div className="outerContainer">
      <div className="container">
        <InfoBar room={room} usersCount={users.length} />

        <div className="chatBody">
          <Messages messages={messages} name={name} />

          {typingUser && typingUser !== name && (
            <div className="typingIndicator">
              ✍️ {typingUser} is typing...
            </div>
          )}
        </div>

        <Input
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
          onTyping={handleTyping}
        />
      </div>

      <TextContainer users={users} />
    </div>
  );
};

export default Chat;
