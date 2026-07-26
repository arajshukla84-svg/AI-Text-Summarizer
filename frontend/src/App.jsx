import { useState, useEffect } from "react";
import "./App.css";
import { summarizeText } from "./services/api";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleSummarize = async () => {
    if (!text.trim()) {
      alert("Please enter some text.");
      return;
    }

    try {
      setLoading(true);
      const data = await summarizeText(text);
      setSummary(data.summary);
    } catch (error) {
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText("");
    setSummary("");
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!summary) return;

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      alert("Failed to copy summary.");
    }
  };

  const handleDownload = () => {
    if (!summary) return;

    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "summary.txt";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <div className="top-bar">
        <h1>🤖 AI Text Summarizer</h1>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <p className="subtitle">
        Paste your text below and get an AI-powered summary instantly.
      </p>

      <textarea
        placeholder="Paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p className="counter">
        Characters: {text.length}
      </p>

      <div className="buttons">
        <button onClick={handleSummarize} disabled={loading}>
          {loading ? "Summarizing..." : "Summarize"}
        </button>

        <button className="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </div>

      <div className="summary-box">
        <h2>Summary</h2>

        <p>
          {summary || "Your AI-generated summary will appear here."}
        </p>

        {summary && (
          <div className="summary-actions">
            <button className="copy-btn" onClick={handleCopy}>
              {copied ? "✅ Copied!" : "📋 Copy Summary"}
            </button>

            <button className="download-btn" onClick={handleDownload}>
              📄 Download Summary
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;