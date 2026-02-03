import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import Alert from "./components/Alert";
import "./index.css";

function App() {
  const [mode, setMode] = useState("light");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#0f172a";
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enabled", "success");
    }
  };

  useEffect(() => {}, []);

  return (
    <>
      <div
        className={`min-h-screen ${mode === "dark" ? "bg-[#0f172a]" : "bg-white"}`}
      >
        <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <div className="container mx-auto my-3">
          <TextForm
            showAlert={showAlert}
            heading="Try TextUtils - Word Counter, Character Counter, Remove extra spaces"
            mode={mode}
          />
        </div>
      </div>
    </>
  );
}

export default App;
