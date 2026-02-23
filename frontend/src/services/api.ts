export default async function sendMessage(message: string) {

    const request = await fetch("http://localhost:5000/chat/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const json = await request.json();

    return json.response;
}