import React, { useState } from "react";

function TelegramForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const TOKEN = "7539843434:AAEsj_rAGHdeRW29eNoDzfV2F267syRCfJ4"; 
  const CHAT_ID = -1002912019768;
  const URL = `https://api.telegram.org/bot${TOKEN}/sendMessage`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !description) return;

    const text = `📝 Yangi xabar!\n👤 Ism: ${name}\n📌 Xabar: ${description}`;

    try {
      const res = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text,
        }),
      });

      const data = await res.json();
      if (data.ok) {
        alert("Xabar yuborildi ✅");
        setName("");
        setDescription("");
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
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
        
        <input
          type="text"
          placeholder="Ismingizni kiriting"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ padding: "10px" }}
        />

        <textarea
          placeholder="Xabar matnini yozing"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          style={{ padding: "10px", minHeight: "100px" }}
        />

        <button
          type="submit"
          style={{
            padding: "10px",
            background: "orange",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default TelegramForm;
