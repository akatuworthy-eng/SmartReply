import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Connecting to SmartReply API…");

  useEffect(() => {
    fetch("https://smartreply-production.up.railway.app")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`API request failed with status ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setMessage(data.msg || "SmartReply API is online.");
      })
      .catch((err) => {
        console.error("Error fetching from backend:", err);
        setMessage("Unable to connect to the SmartReply API.");
      });
  }, []);

  return (
    <main className="App">
      <header className="App-header">
        <h1>SmartReply</h1>
        <p role="status" aria-live="polite">{message}</p>
      </header>
    </main>
  );
}

export default App;
