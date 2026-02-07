import { useEffect, useState } from "react";

const API = "http://localhost:4000";

function App() {
  const [user, setUser] = useState(null);
  const [quote, setQuote] = useState(null);
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchMe = async () => {
    try {
      const res = await fetch(`${API}/me`, {
        credentials: "include",
      });
      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMe();
  }, []);

  const getQuote = async () => {
    setLoading(true);
    const res = await fetch(`${API}/quote`, {
      credentials: "include",
    });

    const data = await res.json();

    setQuote(data);
    setRate({
      limit: Number(res.headers.get("X-RateLimit-Limit")),
      remaining: Number(res.headers.get("X-RateLimit-Remaining")),
      reset: Number(res.headers.get("X-RateLimit-Reset")),
    });

    if (rate.limit === 0) {
      alert("Rate limit exceeded. Please try again later.");
    }
    setLoading(false);
  };

  const logout = async () => {
    await fetch(`${API}/logout`, {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    setQuote(null);
    setRate(null);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🌱 Daily Quotes</h1>

        {!user && (
          <button
            style={styles.primaryBtn}
            onClick={() => (window.location.href = `${API}/auth/google`)}
          >
            Login with Google
          </button>
        )}

        {user && (
          <>
            <p style={styles.userText}>
              Logged in as <b>{user.email}</b>
            </p>

            <div style={styles.actions}>
              <button style={styles.primaryBtn} onClick={getQuote}>
                {loading ? "Loading..." : "Get Quote"}
              </button>
              <button style={styles.secondaryBtn} onClick={logout}>
                Logout
              </button>
            </div>

            {quote && (
              <div style={styles.quoteBox}>
                <p style={styles.quoteText}>"{quote.text}"</p>
                <p style={styles.author}>- {quote.author}</p>
              </div>
            )}

            {rate && (
              <p style={styles.rate}>
                Remaining: {rate.remaining} / {rate.limit} • resets in{" "}
                {rate.reset}s
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #66aaea, #764ba2)",
    fontFamily: "sans-serif",
  },
  card: {
    background: "#f7f0f0",
    padding: "30px",
    borderRadius: "12px",
    width: "360px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },
  title: {
    marginBottom: "20px",
  },
  primaryBtn: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "6px",
    background: "#667eea",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
    marginBottom: "10px",
  },
  secondaryBtn: {
    padding: "10px 16px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    background: "#fff",
    cursor: "pointer",
    fontSize: "14px",
    marginBottom: "10px",
  },
  actions: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "20px",
  },
  quoteBox: {
    background: "#fff6d6",
    padding: "16px",
    borderRadius: "8px",
    marginTop: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },
  quoteText: {
    fontStyle: "italic",
    marginBottom: "8px",
  },
  author: {
    fontSize: "13px",
    color: "#555",
    fontWeight: 700,
  },
  userText: {
    fontSize: "14px",
    marginBottom: "20px",
  },
  rate: {
    marginTop: "12px",
    fontSize: "12px",
    color: "#666",
  },
};
