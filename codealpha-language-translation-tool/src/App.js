import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("fr");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const languages = [
    { code: "en", name: "English" },
    { code: "ar", name: "Arabic" },
    { code: "fr", name: "French" },
    { code: "es", name: "Spanish" },
    { code: "de", name: "German" },
    { code: "it", name: "Italian" },
    { code: "pt", name: "Portuguese" },
    { code: "ru", name: "Russian" },
    { code: "tr", name: "Turkish" },
    { code: "ja", name: "Japanese" },
    { code: "ko", name: "Korean" },
    { code: "zh", name: "Chinese" },
    { code: "hi", name: "Hindi" }
  ];

  const translateWithLibreTranslate = async () => {
    const response = await fetch("https://libretranslate.com/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: "text"
      })
    });

    if (!response.ok) {
      throw new Error("LibreTranslate failed");
    }

    const data = await response.json();

    if (!data || !data.translatedText) {
      throw new Error("Invalid LibreTranslate response");
    }

    return data.translatedText;
  };

  const translateWithMyMemory = async () => {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=${sourceLang}|${targetLang}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("MyMemory failed");
    }

    const data = await response.json();

    if (!data?.responseData?.translatedText) {
      throw new Error("Invalid MyMemory response");
    }

    return data.responseData.translatedText;
  };

  const translateText = async () => {
    if (!text.trim()) {
      setError("Please enter text to translate.");
      return;
    }

    if (sourceLang === targetLang) {
      setError("Source and target languages must be different.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setTranslatedText("");

      try {
        const result = await translateWithLibreTranslate();
        setTranslatedText(result);
      } catch (libreError) {
        const fallbackResult = await translateWithMyMemory();
        setTranslatedText(fallbackResult);
      }
    } catch (err) {
      setError("Translation API is not responding right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const copyText = async () => {
    if (!translatedText) return;

    try {
      await navigator.clipboard.writeText(translatedText);
      alert("Translated text copied.");
    } catch (err) {
      alert("Could not copy text.");
    }
  };

  const speakText = () => {
    if (!translatedText) return;

    const utterance = new SpeechSynthesisUtterance(translatedText);
    utterance.lang = targetLang;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const clearFields = () => {
    setText("");
    setTranslatedText("");
    setError("");
  };

  const swapLanguages = () => {
    const oldSource = sourceLang;
    const oldTarget = targetLang;
    const oldText = text;
    const oldTranslatedText = translatedText;

    setSourceLang(oldTarget);
    setTargetLang(oldSource);
    setText(oldTranslatedText || oldText);
    setTranslatedText(oldText);
    setError("");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Language Translation Tool</h1>
        <p className="subtitle">
          Enter text, choose source and target languages, and translate it.
        </p>

        <div className="row">
          <div className="field">
            <label>Source Language</label>
            <select
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <button className="swap-btn" onClick={swapLanguages}>
            Swap
          </button>

          <div className="field">
            <label>Target Language</label>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid">
          <div>
            <label>Enter Text</label>
            <textarea
              rows="10"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type text here..."
            />
          </div>

          <div>
            <div className="output-header">
              <label>Translated Text</label>
              <div className="actions-small">
                <button onClick={copyText}>Copy</button>
                <button onClick={speakText}>Speak</button>
              </div>
            </div>

            <div className="output-box">
              {loading
                ? "Translating..."
                : translatedText || "Translation will appear here."}
            </div>
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="actions">
          <button onClick={translateText}>Translate</button>
          <button onClick={clearFields} className="secondary">
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;