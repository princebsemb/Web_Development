async function translateText() {
    const inputText = document.getElementById("inputText");
    const outputText = document.getElementById("outputText");
    const language = document.getElementById("language");

    const text = inputText.value.trim();
    const targetLang = language.value;

    if (!text) {
        outputText.value = "Please enter some text.";
        return;
    }

    outputText.value = "Translating...";

    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=auto|${targetLang}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (
            data &&
            data.responseData &&
            data.responseData.translatedText
        ) {
            outputText.value = data.responseData.translatedText;
        } else {
            outputText.value = "Translation not available.";
        }

    } catch (error) {
        console.error("Translation Error:", error);
        outputText.value = "Failed to translate. Please try again.";
    }
}