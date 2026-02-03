import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

export default function TextForm(props) {
  const [text, setText] = useState("");

  useEffect(() => {
    const savedText = localStorage.getItem("textUtilsData");
    if (savedText) {
      setText(savedText);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("textUtilsData", text);
  }, [text]);

  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to uppercase!", "success");
  };

  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to lowercase!", "success");
  };

  const handleClearClick = () => {
    let newText = "";
    setText(newText);
    props.showAlert("Text Cleared!", "success");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Copied to Clipboard!", "success");
  };

  const handleExtraSpaces = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("Extra spaces removed!", "success");
  };

  const handleTitleCase = () => {
    let newText = text
      .toLowerCase()
      .split(" ")
      .map(function (word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      })
      .join(" ");
    setText(newText);
    props.showAlert("Converted to Title Case!", "success");
  };

  const handleSentenceCase = () => {
    let newText = text
      .toLowerCase()
      .replace(/(^\s*\w|[\.\!\?]\s*\w)/g, function (c) {
        return c.toUpperCase();
      });
    setText(newText);
    props.showAlert("Converted to Sentence Case!", "success");
  };

  const handleSpeak = () => {
    let msg = new SpeechSynthesisUtterance();
    msg.text = text;
    window.speechSynthesis.speak(msg);
    props.showAlert("Speaking...", "success");
  };

  const handleListen = () => {
    if ("webkitSpeechRecognition" in window) {
      const SpeechRecognition = window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = "en-US";
      recognition.onresult = (event) => {
        setText(event.results[0][0].transcript);
        props.showAlert("Speech recognized!", "success");
      };
      recognition.start();
      props.showAlert("Listening...", "success");
    } else {
      props.showAlert(
        "Speech Recognition not supported in this browser",
        "warning",
      );
    }
  };

  return (
    <div
      className={`container mx-auto px-4 ${props.mode === "dark" ? "text-white" : "text-slate-900"}`}
    >
      <h1 className="text-3xl font-bold mb-4 mt-8">{props.heading}</h1>
      <div className="mb-4">
        <textarea
          className={`w-full p-4 text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${props.mode === "dark" ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-gray-300 text-slate-900"}`}
          value={text}
          onChange={handleOnChange}
          rows="8"
          placeholder="Enter text here..."
        ></textarea>
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          disabled={text.length === 0}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          onClick={handleUpClick}
        >
          Convert to Uppercase
        </button>
        <button
          disabled={text.length === 0}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          onClick={handleLoClick}
        >
          Convert to Lowercase
        </button>
        <button
          disabled={text.length === 0}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          onClick={handleTitleCase}
        >
          Title Case
        </button>
        <button
          disabled={text.length === 0}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          onClick={handleSentenceCase}
        >
          Sentence Case
        </button>
        <button
          disabled={text.length === 0}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          onClick={handleCopy}
        >
          Copy Text
        </button>
        <button
          disabled={text.length === 0}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          onClick={handleExtraSpaces}
        >
          Remove Extra Spaces
        </button>
        <button
          disabled={text.length === 0}
          className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition"
          onClick={handleSpeak}
        >
          Speak
        </button>
        <button
          className="px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition"
          onClick={handleListen}
        >
          Listen
        </button>
        <button
          disabled={text.length === 0}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
          onClick={handleClearClick}
        >
          Clear Text
        </button>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Your Text Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div
            className={`p-4 rounded-lg shadow-sm ${props.mode === "dark" ? "bg-slate-800" : "bg-gray-100"}`}
          >
            <p className="text-xl font-bold">
              {
                text.split(/\s+/).filter((element) => {
                  return element.length !== 0;
                }).length
              }
            </p>
            <p className="opacity-70">Words</p>
          </div>
          <div
            className={`p-4 rounded-lg shadow-sm ${props.mode === "dark" ? "bg-slate-800" : "bg-gray-100"}`}
          >
            <p className="text-xl font-bold">{text.length}</p>
            <p className="opacity-70">Characters</p>
          </div>
          <div
            className={`p-4 rounded-lg shadow-sm ${props.mode === "dark" ? "bg-slate-800" : "bg-gray-100"}`}
          >
            <p className="text-xl font-bold">
              {0.005 *
                text.split(/\s+/).filter((element) => {
                  return element.length !== 0;
                }).length}
            </p>
            <p className="opacity-70">Minutes Read</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-2">Preview</h2>
        <div
          className={`p-4 rounded-lg border min-h-[100px] ${props.mode === "dark" ? "bg-slate-800 border-slate-700" : "bg-gray-50 border-gray-200"}`}
        >
          <p>{text.length > 0 ? text : "Nothing to preview!"}</p>
        </div>
      </div>
    </div>
  );
}

TextForm.propTypes = {
  heading: PropTypes.string.isRequired,
  mode: PropTypes.string,
  showAlert: PropTypes.func,
};
