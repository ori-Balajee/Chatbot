import { useState,useEffect, useRef } from 'react'
import { ChatInput } from './Component/ChatInput';
import { ChatMessage } from './Component/ChatMessage';
import './App.css'


function ChatMessages({chatMessages}){
    const chatMessagesRef = useRef(null);

    useEffect(()=>{
        const containerElem = chatMessagesRef.current;
        if(containerElem){
            containerElem.scrollTop = containerElem.scrollHeight;
        }
    },[chatMessages]);

    return (
        <div className="chat-messages-container" ref={chatMessagesRef}>
          {chatMessages.map((msg)=>{
            return(
                <ChatMessage
                key = {msg.id}
                message = {msg.message}
                sender = {msg.sender}
                />  
            );}
          )}
        </div>
    );   
}

function App(){
    const [chatMessages, setChatMessages] = useState([{
          message:"Hello! How can I help you?",
          sender:"robot",
          id :'id2'
    }]);
    // const [chatMessages,setChatMessages] = arr;
    // const chatMessages = arr[0];
    // const setChatMessages = arr[1];
    
    return (
        <div className="app-container">
          <ChatMessages
            chatMessages = {chatMessages}
          />
          <ChatInput
            chatMessages = {chatMessages}
            setChatMessages = {setChatMessages}
          />
        </div>
    );
}

export default App
