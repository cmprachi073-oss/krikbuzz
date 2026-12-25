import { useEffect, useRef } from "react";
import "./fanchatpanel.css";

function FanChatPanel({ onClose, chatMsgs=[], API_URL }) {
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [chatMsgs]);

  return (
    <div className="chat-overlay" onClick={onClose}>
      <aside className="chat-panel" onClick={(e) => e.stopPropagation()}>
        <div className="chat-head">
          <b>💬 Fan Chat</b>
          <button className="chat-close" onClick={onClose}>✕</button>
        </div>

        <div className="chat-list" ref={listRef}>
          {chatMsgs.map((m, i) => (
            <div key={i} className="chat-line">
              <b>{m.user}:</b> {m.text}
            </div>
          ))}
        </div>

        <div className="chat-input-row">
          <input
            id="chatInput"
            placeholder="Write something..."
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                document.getElementById("chatSendBtn").click();
              }
            }}
          />
          <button
            id="chatSendBtn"
            onClick={() => {
              const input = document.getElementById("chatInput");
              if (!input.value) return;
              fetch(`${API_URL}/api/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user: "Prachi", text: input.value }),
              });
              input.value = "";
            }}
          >
            Send
          </button>
        </div>
      </aside>
    </div>
  );
}

export default FanChatPanel;