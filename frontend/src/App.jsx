import { useState } from "react";
import axios from "axios";
import "./App.css";
import "./index.css";

function App() {
  const [joke, setJoke] = useState({
    setup: "Click the button!",
    punchline: "",
  });
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    try {
      // Dhyaan dena: Deployment ke baad ye URL change hoga (Render ka URL aayega)
      const res = await axios.get("https://joke-generator-dnpl.onrender.com");
      setJoke(res.data);
    } catch (err) {
      setJoke({
        setup: "Error fetching joke!",
        punchline: "Check if backend is running.",
      });
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <h1>🚀 Joke Generator</h1>
      <div className="card">
        <h3>{joke.setup}</h3>
        <p>
          <em>{joke.punchline}</em>
        </p>
        <button onClick={fetchJoke} disabled={loading}>
          {loading ? "Loading..." : "Get New Joke"}
        </button>
      </div>
    </div>
  );
}

export default App;
