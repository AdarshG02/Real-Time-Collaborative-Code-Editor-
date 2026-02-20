
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:3000";

function Editor() {
  const socketRef = useRef(null);
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, []);

  const connectAndJoinRoom = () => {
    const trimmedRoomId = roomId.trim();
    const trimmedUsername = username.trim();

    if (!trimmedRoomId || !trimmedUsername) {
      setStatus("Please provide room id and username.");
      return;
    }

    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }

    const socket = io(SOCKET_URL, { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("connect", () => {
      setIsConnected(true);
      setStatus(`Connected: ${socket.id}`);
      socket.emit("join-room", { roomId: trimmedRoomId, username: trimmedUsername });
    });

    socket.on("room-code", ({ code: roomCode }) => {
      setCode(roomCode || "");
      setStatus(`Joined room ${trimmedRoomId}`);
    });

    socket.on("code-change", ({ code: nextCode }) => {
      setCode(nextCode || "");
    });

    socket.on("user-joined", ({ username: joinedUser }) => {
      setStatus(`${joinedUser} joined the room`);
    });

    socket.on("error", ({ message }) => {
      setStatus(message || "Socket error");
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
      setStatus("Disconnected");
    });
  };

  const handleCodeChange = (event) => {
    const nextCode = event.target.value;
    setCode(nextCode);

    if (socketRef.current && isConnected) {
      socketRef.current.emit("code-change", { roomId: roomId.trim(), code: nextCode });
    }
  };

  const saveCode = () => {
    if (!socketRef.current || !isConnected) {
      setStatus("Connect to a room before saving.");
      return;
    }

    socketRef.current.emit("save-code", { roomId: roomId.trim(), code });
    setStatus("Code saved");
  };

  return (
    <div style={{ padding: "1rem", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Realtime Editor</h1>
      <p>Socket endpoint: {SOCKET_URL}</p>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Room ID"
          value={roomId}
          onChange={(event) => setRoomId(event.target.value)}
        />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <button onClick={connectAndJoinRoom}>Connect</button>
        <button onClick={saveCode} disabled={!isConnected}>
          Save
        </button>
      </div>

      <textarea
        value={code}
        onChange={handleCodeChange}
        placeholder="Start typing your code..."
        style={{ width: "100%", height: "400px", fontFamily: "monospace", fontSize: "14px" }}
      />

      <p>Status: {status}</p>
    </div>
  );
}

export default Editor;
