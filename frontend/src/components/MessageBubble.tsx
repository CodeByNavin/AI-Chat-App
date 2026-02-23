import { type Message } from "../types/Message"

export default function MessageBubble({
    data
}: {
    data: Message
}) {

    return (
        <div
        className={`
            m-2
            max-w-[70%] px-4 py-2 my-1 text-white
            rounded-2xl
            ${data.role === "user" ? "bg-blue-500 self-start" : "bg-gray-500 self-end"}
            whitespace-pre-wrap
            break-words
        `}
        >
            {data.content}
        </div>
    )
}