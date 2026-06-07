import { useState } from "react";
import "../components/Css/Home.css";

function Home() {
  const [text, setText] = useState("");
  const [alert, setAlert] = useState({ msg: "", type: "" });

  const showAlert = (msg, type) => {
    setAlert({ msg, type });
    setTimeout(() => setAlert({ msg: "", type: "" }), 2000);
  };

  const handleCapital = () => {
    if (text) {
      setText(text.toUpperCase());
      showAlert("Converted to Uppercase successfully!", "success");
    } else {
      showAlert("Please enter some text first!", "warning");
    }
  };

  const handleLower = () => {
    if (text) {
      setText(text.toLowerCase());
      showAlert("Converted to Lowercase successfully!", "success");
    } else {
      showAlert("Please enter some text first!", "warning");
    }
  };

  const handleRemoveDoubleSpace = () => {
    if (text) {
      setText(text.replace(/\s+/g, " "));
      showAlert("Extra spaces removed successfully!", "success");
    } else {
      showAlert("Please enter some text first!", "warning");
    }
  };

  const handleRemoveSpace = () => {
    if (text) {
      setText(text.replace(/\s/g, ""));
      showAlert("All spaces removed successfully!", "success");
    } else {
      showAlert("Please enter some text first!", "warning");
    }
  };

  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      showAlert("Text copied to clipboard!", "success");
    } else {
      showAlert("Nothing to copy!", "warning");
    }
  };

  const handleClear = () => {
    if (text) {
      setText("");
      showAlert("Text cleared!", "success");
    } else {
      showAlert("Already empty!", "warning");
    }
  };

  const wordCount = text.split(/\s+/).filter((word) => word !== "").length;

  return (
    <div className="container">
      <h1 className="container-heading">
        Welcome to Text Analysing Tool{" "}
        <span className="brand-highlight">Letter Lab</span>
      </h1>

      <textarea
        placeholder="Write or paste your text here to analyze..."
        className="text-container-textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className={`alert-box ${alert.type}`}>{alert.msg}</div>

      <div className="btn-container">
        <button className="action-btn" onClick={handleCapital}>
          Convert To Capital
        </button>
        <button className="action-btn" onClick={handleLower}>
          Convert To Lower
        </button>
        <button className="action-btn" onClick={handleRemoveDoubleSpace}>
          Remove Double Space
        </button>
        <button className="action-btn" onClick={handleRemoveSpace}>
          Remove All Space
        </button>
        <button className="action-btn copy-btn" onClick={handleCopy}>
          Copy Text
        </button>
        <button className="action-btn clear-btn" onClick={handleClear}>
          Clear Text
        </button>
      </div>

      <div className="summary-container">
        <h2>Text Summary</h2>
        <div className="summary-grid">
          <div className="summary-card">
            <span>Characters</span>
            <h3>{text.length}</h3>
          </div>
          <div className="summary-card">
            <span>Words</span>
            <h3>{wordCount}</h3>
          </div>
          <div className="summary-card">
            <span>Reading Time</span>
            <h3>{Math.ceil(wordCount / 200)} min</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
