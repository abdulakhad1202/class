import React, { useState } from "react";

function TelegramForm() {
  const [message, setMessage] = useState("");

  const TOKEN = "7539843434:AAEsj_rAGHdeRW29eNoDzfV2F267syRCfJ4"; 
  const CHAT_ID = "https://t.me/chatt_bo"; 
  const URL = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message) return;

    try {
      const res = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
        }),
      });

      const data = await res.json();
      if (data.ok) {
        alert("Xabar yuborildi ✅");
        setMessage("");
      } else {
        alert("Xatolik ❌: " + data.description);
      }
    } catch (error) {
      alert("Xatolik: " + error.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Telegram Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Xabar kiriting"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          style={{ padding: "10px", width: "250px" }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            marginLeft: "10px",
            background: "orange",
            border: "none",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default TelegramForm;
