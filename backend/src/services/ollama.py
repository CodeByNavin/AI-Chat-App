from ollama import chat

messages = []

def sendMessage(message: str) -> list:
    messages.append({
        "role": "user",
        "content": message
    })

    model = chat(
        model="neural-chat:7b",
        messages=messages
    )

    response = model["message"]["content"]

    messages.append({
        "role": "assistant",
        "content": response
    })

    

    return messages[1:]

    