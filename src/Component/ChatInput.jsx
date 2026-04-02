import { useState} from 'react'
import { chatbot } from 'supersimpledev';


export function ChatInput({chatMessages, setChatMessages}){
    const [inputText, setInputText] = useState('');

    function saveInputText(e){
        setInputText(e.target.value);
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }else if (e.key === 'Escape') {
            setInputText('');
        }
    }

    function sendMessage(){
        const newChatMessages = [
        ...chatMessages,
            {
                message: inputText,
                sender: 'user',
                id : crypto.randomUUID()
            },{
                message:"Typing...",
                sender:'robot',
                id:'loading'
            }
        ];

        setChatMessages(newChatMessages);
        setInputText('');

        setTimeout(()=>{
            let response = chatbot.getResponse(inputText);
            if (inputText.toLowerCase().includes('hi')){
                response = chatbot.getResponse("hello");
            }
            const updatedMessages = newChatMessages.map((msg)=>{
                if(msg.id === 'loading'){
                    return({
                            message: response,
                            sender: 'robot',
                            id: crypto.randomUUID()
                    });
                }
                return msg;
            });
            setChatMessages(updatedMessages);
        },2000);     
    }

    return(
        <div className="chat-input-container">
            <input 
            placeholder = "What's your query?"
            size="40"
            onChange = {saveInputText}
            onKeyDown = {handleKeyDown}
            value = {inputText}
            className = "chat-input"
            />
            <button 
                onClick={sendMessage} 
                className = "send-button"
            >Send</button>
        </div>
    );
}