import { useState } from "react";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState(null);

  const findGreatest = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    const c = parseFloat(num3);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      setResult("❌ Please enter valid numbers in all fields");
      return;
    }

    let greatest = Math.max(a, b, c);
    setResult(`✅ Greatest number is: ${greatest}`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "linear-gradient(to right, #8360c3, #2ebf91)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>🔢 Greatest of Three Numbers</h1>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        style={inputStyle}
      />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        style={inputStyle}
      />

      <input
        type="number"
        placeholder="Enter third number"
        value={num3}
        onChange={(e) => setNum3(e.target.value)}
        style={inputStyle}
      />

      <button onClick={findGreatest} style={buttonStyle}>
        Find Greatest
      </button>

      {result && (
        <div style={resultStyle}>
          {result}
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  fontSize: "16px",
  marginBottom: "10px",
  width: "250px",
  textAlign: "center",
};

const buttonStyle = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  backgroundColor: "#ff5722",
  color: "white",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px",
};

const resultStyle = {
  fontSize: "18px",
  fontWeight: "bold",
  padding: "10px 20px",
  borderRadius: "8px",
  backgroundColor: "rgba(0,0,0,0.3)",
  marginTop: "20px",
};

export default App;
