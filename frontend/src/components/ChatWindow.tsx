import { useEffect, useState } from "react";
import MessageInput from "./MessageInput";
import { type Message } from "../types/Message";
import MessageBubble from "./MessageBubble";

export default function ChatWindow() {

    const [messages, setMessages] = useState<Message[]>([])

    useEffect(() => {
        console.log(messages)
    }, [messages])

    return (
        <div className="flex flex-col self-center bg-gray-400/40 h-125 w-100 rounded">
            
            {/* Chat messages area */}
            <div className="flex-1 overflow-y-auto">
                {messages.map((v: Message, i: number) => (
                    <MessageBubble key={i} data={v} />
                ))}
            </div>

            {/* Input stays at bottom */}
            <MessageInput setMessages={setMessages}/>
        </div>
    )
}