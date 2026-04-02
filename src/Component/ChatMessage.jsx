


export function ChatMessage(props){
    // const message = props.message;
    // const sender = props.sender;               
    const {message, sender} = props;

    return(
        <div className={sender=== "user"? 'chat-message-user':'chat-message-robot'}>
            {sender === 'robot' && 
                <img src="https://i.pinimg.com/736x/f1/7d/db/f17ddb244e3f2f6a720e61cd3f8161fb.jpg" 
                className="chat-message-profile"
            />}
            <div className="chat-message-text"> 
                {message} 
            </div>
            {sender === 'user' && 
                <img src="https://i.pinimg.com/1200x/c7/92/9e/c7929e65a20c9d0ee2c8aa5599335fbb.jpg" 
                className="chat-message-profile"
            />}

        </div>
    );
}
