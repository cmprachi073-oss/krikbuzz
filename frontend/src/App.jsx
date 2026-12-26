import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import SearchPage from "./pages/searchpage";
import NotificationPage from "./pages/notificationpage";
import MenuDrawer from "./pages/menudrawer";
import FanChatPanel from "./pages/fanchatpanel";
import Login from "./pages/login";


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const socket = io(API_URL);


function App() {
  const [match, setMatch] = useState(null);
  const [chatMsgs, setChatMsgs] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(localStorage.getItem("user"));


  useEffect(() => {
    fetch(`${API_URL}/api/matches/demo`)
      .then(r => r.json()).then(setMatch);

    socket.on("score", (data) => setMatch(data));
    socket.on("chat", (msg) => setChatMsgs((prev) => [...prev, msg]));

   fetch(`${API_URL}/api/chat`).then(r => r.json()).then(setChatMsgs);
  }, []);
if (!match && page !== "login") return <h2>Loading match...</h2>;

  return (
    <>
      <div className="bg-[#f1f5f9] min-h-screen pb-10">

        {/* --- Header --- */}
        <div className="bg-[#0f1e2e] text-white flex items-center justify-between px-4 py-3 sticky top-0 z-50 shadow-md">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-xl">🏏</div>
            <h1 className="text-[26px] font-bold tracking-tight">Krikbuzz</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 bg-red-500/15 text-red-400 text-[13px] font-bold px-2.5 py-1 rounded-md">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              LIVE
            </span>
            {user ? (
  <button onClick={() => { localStorage.removeItem("user"); setUser(null); }}
    className="bg-[#009270] px-3 py-1 rounded-md text-sm font-bold cursor-pointer">
    {user} · Logout
  </button>
) : (
  <button onClick={() => setPage("login")}
    className="bg-[#009270] px-3 py-1 rounded-md text-sm font-bold cursor-pointer">
    Login
  </button>
)}
            <button onClick={() => setSearchOpen(true)}style={{ cursor: "pointer" }}>🔍</button>
            <button onClick={() => setNotifOpen(true)}style={{ cursor: "pointer" }}>🔔</button>
            <button onClick={() => user ? setMenuOpen(true) : setPage("login")} style={{ cursor: "pointer" }}>☰</button>
          </div>
        </div>

        {page === "login" ? (<Login  onClose={() => setPage("home")} onLogin={(name) => { setUser(name); setPage("home"); }}/>) : ( <div className="p-4">
        {/* --- Score card --- */}
        <div style={{ background: "#0f172a", color: "white", padding: 16, borderRadius: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <b>{match.team1}</b>
            <b>{match.score}/{match.wickets} ({match.overs} ov)</b>
          </div>
          <p style={{ fontSize: 13, opacity: 0.8 }}>
            {match.striker}* | {match.nonStriker} | Bowler: {match.bowler}
          </p>
          <div style={{ display: "flex", gap: 6 }}>
            {match.lastBalls.map((b, i) => (
              <span key={i} style={{
                width: 28, height: 28, borderRadius: "50%",
                background: b === "W" ? "red" : b === 4 || b === 6 ? "green" : "white",
                color: b === "W" || b === 4 || b === 6 ? "white" : "black",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13
              }}>{b}</span> 
            ))}
          </div>
        </div>

        {/* --- UPCOMING BANNER --- */}
<button
  onClick={() => user ? setPage("upcoming") : setPage("login")}
  className="w-full text-left mt-3 rounded-xl p-4 text-white cursor-pointer shadow-md"
  style={{ background: "linear-gradient(90deg, #009270, #0f1e2e)" }}>
  <div className="flex items-center justify-between">
    <div>
      <p className="text-xs font-bold tracking-wide opacity-80">
        📅 UPCOMING MATCHES
      </p>
      <p className="text-lg font-bold mt-1">
        Next matches? 👀
      </p>
      <p className="text-sm opacity-80">
        {user ? "Check who’s playing where →" : "Login to view upcoming matches 🔒"}
      </p>
    </div>
    <span className="bg-white text-[#009270] text-2xl font-bold w-11 h-11 rounded-full flex items-center justify-center animate-pulse">
      →
    </span>
  </div>
</button>

        {/* --- PREDICTION BOX --- */}
        <div style={{ background: "#fdf9e8", padding: 12, borderRadius: 12, marginTop: 12 , border: "1px solid #fcd34d"
        }}>
          <b>🎯 Agli Ball Pe Kya Hoga?</b>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            {["0", "1", "4", "6", "W"].map((g) => (
                <button key={g} onClick={() => {if (!user) { setPage("login"); return; }
                    fetch(`${API_URL}/api/predict`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ user: "user", guess: g })
                }).then(() => alert(`you predicted ${g} ! Locked!`));
              }} style={{ padding: "10px 14px", borderRadius: 8, border: "1px solid #ccc", background: "white", fontWeight: "bold", cursor: "pointer" }}>
                {g}
              </button>
            ))}
          </div>
          <p style={{ fontSize: 16 }}>Sahi hua to +10 points!</p>
        </div>

        {/* ---BALL BY BALL--- */}
        <h3>Ball by Ball</h3>
        {match.commentary.map((c, i) => (
          <div key={i} style={{ borderBottom: "1px solid #ddd", padding: "8px 0" }}>
            <b>{c.over} - {c.result}</b> <span>({c.score})</span>
            <div>{c.text}</div>
          </div>
        ))}
        </div>
      )}
      </div>
      {searchOpen && <SearchPage onClose={() => setSearchOpen(false)} />}
      {notifOpen && <NotificationPage onClose={() => setNotifOpen(false)} />}
      {menuOpen && (
      <MenuDrawer  onClose={() => setMenuOpen(false)} onFunChat={() => { setMenuOpen(false); setChatOpen(true); }} user={user} onUpcoming={() => { setMenuOpen(false); setPage("upcoming"); }}
        onLogin={() => { setMenuOpen(false); setPage("login"); }} onLogout={() => {
        localStorage.removeItem("user"); setUser(null);setPage("home");setMenuOpen(false);
         }}
      />
  )}
        {chatOpen && (<FanChatPanel onClose={() => setChatOpen(false)} chatMsgs={chatMsgs} API_URL={API_URL} 
        />
      )}
    </>
  );
}
export default App;





















