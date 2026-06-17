import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      const currentTime =
        now.getHours() +
        ":" +
        now.getMinutes() +
        ":" +
        now.getSeconds();

      setTime(currentTime);
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>Digital Clock</h1>

      <h2>{time}</h2>
    </div>
  );
}

export default App;