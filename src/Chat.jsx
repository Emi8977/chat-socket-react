import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:8081");

export default function Chat() {
  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState([]);

  useEffect(() => {
    socket.on("mensajeServidor", (dato) => {
      setMensajes((prev) => [...prev, dato]);
    });

    return () => socket.off("mensajeServidor");
  }, []);

  const enviar = () => {
    if (mensaje.trim() !== "") {
      socket.emit("mensajeCliente", mensaje);
      setMensaje("");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f787dbff",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Press Start 2P', monospace",
        color: "#00ffff",
      }}
    >
      <div
        style={{
          border: "3px solid #000000ff",
          borderRadius: "10px",
          width: "400px",
          height: "500px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "lightblue",
          padding: "15px",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            color: "#171717ff",
            marginBottom: "10px",
          }}
        >
          💬 CHAT CLIENTE-SERVIDOR
        </h3>

        <div
          style={{
            flexGrow: 1,
            border: "2px solid #030303ff",
            borderRadius: "5px",
            overflowY: "auto",
            padding: "10px",
            marginBottom: "10px",
            backgroundColor: "#76e730ff",
            color: "#171717ff"
          }}
        >
          {mensajes.map((m, i) => (
            <div
              key={i}
              style={{
                marginBottom: "6px"
              }}
            >
              ▶ {m}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <input
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="Escribí tu mensaje..."
            style={{
              flexGrow: 1,
              backgroundColor: "#ceaaf0ff",
              color: "#171717ff",
              border: "2px solid #000000ff",
              borderRadius: "5px",
              padding: "10px",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "12px",
              outline: "none"
            }}
          />
          <button
            onClick={enviar}
            style={{
              backgroundColor: "#ff00ff",
              border: "2px solid #000000ff",
              color: "#171717ff",
              padding: "10px 14px",
              borderRadius: "50%",
              fontFamily: "'Press Start 2P', monospace",
              fontSize: "10px",
              cursor: "pointer"
            }}
          >
            SEND
          </button>
        </div>
      </div>
    </div>
  );
}