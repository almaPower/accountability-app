import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/healthService";

function App() {
  const [health, setHealth] = useState("Checking...");
  const [message, setMessage] = useState("Connecting to backend...");
  const [loading, setLoading] = useState(true);

  const checkHealth = async () => {
    setLoading(true);

    try {
      const response = await checkBackendHealth();

      setHealth(response.status);
      setMessage(response.message);
    } catch (error) {
      console.error("Backend health check failed:", error);

      setHealth("DOWN");
      setMessage("Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const fetchHealth = async () => {
      try {
        const response = await checkBackendHealth();

        if (!cancelled) {
          setHealth(response.status);
          setMessage(response.message);
          setLoading(false);
        }
      } catch (error) {
        console.error("Backend health check failed:", error);

        if (!cancelled) {
          setHealth("DOWN");
          setMessage("Unable to connect to backend.");
          setLoading(false);
        }
      }
    };

    fetchHealth();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "100px auto",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h1>Fitness Accountability</h1>

      <h2>Backend Health Check</h2>

      <div
        style={{
          padding: "20px",
          borderRadius: "8px",
          backgroundColor: "#f3f4f6",
          marginTop: "20px",
        }}
      >
        <h3>
          Status:{" "}
          <span
            style={{
              color: health === "UP" ? "green" : "red",
            }}
          >
            {health}
          </span>
        </h3>

        <p>{message}</p>

        <button
          onClick={checkHealth}
          disabled={loading}
          style={{
            padding: "10px 20px",
            cursor: loading ? "wait" : "pointer",
          }}
        >
          {loading ? "Checking..." : "Check Again"}
        </button>
      </div>
    </div>
  );
}

export default App;
