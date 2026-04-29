import { useState } from "react";
import axios from "axios";

function App() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);

  const analyze = async (value) => {
    setPassword(value);

    if (!value) {
      setResult(null);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/analyze", {
        password: value,
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getColor = () => {
    if (!result) return "gray";
    if (result.strength === "Weak") return "red";
    if (result.strength === "Medium") return "orange";
    return "green";
  };

  return (
    <div className="container">
      <h1>🔐 SecurePass</h1>

      <input
        type="password"
        placeholder="Enter password..."
        value={password}
        onChange={(e) => analyze(e.target.value)}
      />

      {result && (
        <>
          <div className="meter">
            <div
              className="bar"
              style={{
                width: `${result.score * 10}%`,
                backgroundColor: getColor(),
              }}
            />
          </div>

          <h2 style={{ color: getColor() }}>
            {result.strength} ({result.score}/10)
          </h2>

          <ul>
            {result.feedback.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;