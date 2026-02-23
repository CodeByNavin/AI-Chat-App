import { useState, type Dispatch, type SetStateAction } from "react"
import sendMessage from "../services/api";
import type { Message } from "../types/Message";



export default function MessageInput({
    setMessages
}: {
    setMessages: Dispatch<SetStateAction<Message[]>>;
}) {

    const [text, setText] = useState<string>("");
    const [disabled, setDisabled] = useState<boolean>(false);

    const onButtonClick = async () => {
        if (!text) return;

        setDisabled(true);

        // Append user message
        setMessages(prev => [...prev, { role: "user", content: text }]);

        setText("");

        try {
            const response = await sendMessage(text);

            // Append backend response to messages
            setMessages(response);
        } catch (err) {
            console.error(err);
        } finally {
            setDisabled(false);
        }
    };

    return (
        <div className="w-full p-4">
            <div className="flex items-center rounded bg-blue-300 h-10 w-full">
                
                <form
                className="flex items-center rounded bg-blue-300 h-10 w-full px-2"
                onSubmit={(e) => {
                    e.preventDefault();
                    onButtonClick(); 
                }}
                >
                <input
                    className="cursor-pointer border-2 flex-1 px-2 text-sm"
                    type="text"
                    onChange={(e) => setText(e.target.value)}
                    value={text}
                    disabled={disabled}
                    placeholder="Input message here"
                />
                <button
                    type="submit" 
                    className="cursor-pointer mx-2 rounded-full bg-blue-500 text-white px-4 py-1.5 text-sm font-semibold disabled:opacity-50"
                    disabled={disabled}
                >
                    Send
                </button>
                </form>
            </div>
        </div>
    )
}