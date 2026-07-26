const API_URL = "http://127.0.0.1:8000/summarize";

export async function summarizeText(text) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            text: text,
        }),
    });

    if (!response.ok) {
        throw new Error("Failed to summarize");
    }

    return await response.json();
}