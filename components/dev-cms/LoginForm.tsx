"use client";

import { type FormEvent, useState } from "react";

export function LoginForm() {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch("/api/admin/login", {
        body: JSON.stringify({
          password: formData.get("password"),
        }),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });

      const payload = await response.json();

      if (response.ok) {
        setMessage("Login successful. Opening visual editor...");
        window.location.href = "/";
        return;
      }

      setMessage(payload.message || "Login failed. Check your password.");
    } catch {
      setMessage("Login request failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      style={{
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        width: "100%",
        maxWidth: "28rem",
        borderRadius: "2rem",
        border: "1px solid #e2e8f0",
        backgroundColor: "white",
        padding: "1.5rem",
        boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
        fontFamily: "system-ui, -apple-system, sans-serif"
      }}
    >
      <div>
        <p style={{
          fontSize: "0.875rem", fontWeight: 900, textTransform: "uppercase", 
          letterSpacing: "0.2em", color: "#d97706", margin: 0
        }}>
          Secret admin portal
        </p>
        <h1 style={{
          marginTop: "0.5rem", fontSize: "1.875rem", fontWeight: 900, 
          color: "#020617", marginBottom: "0.5rem"
        }}>
          Sign in to edit
        </h1>
      </div>
      
      <input
        style={{
          borderRadius: "1rem", border: "1px solid #e2e8f0",
          padding: "0.75rem 1rem", fontWeight: 600,
          fontSize: "1rem", width: "100%", boxSizing: "border-box"
        }}
        name="password"
        placeholder="Admin Password"
        required
        type="password"
      />

      <button style={{
        borderRadius: "1rem", backgroundColor: "#020617", padding: "1rem 1.25rem",
        fontWeight: 900, color: "white", fontSize: "1rem",
        border: "none", cursor: "pointer", marginTop: "0.5rem"
      }}>
        {isLoading ? "Checking..." : "Enter admin"}
      </button>

      {message ? (
        <p style={{
          fontSize: "0.875rem", fontWeight: 700, margin: 0,
          color: message.startsWith("Login successful") ? "#047857" : "#dc2626"
        }}>
          {message}
        </p>
      ) : null}

      {process.env.NODE_ENV === "development" ? (
        <p style={{
          borderRadius: "1rem", backgroundColor: "#fffbeb", padding: "0.75rem",
          fontSize: "0.75rem", fontWeight: 700, lineHeight: 1.5,
          color: "#78350f", margin: 0
        }}>
          Local default if `.env` is not configured: change-this-password
        </p>
      ) : null}
    </form>
  );
}
