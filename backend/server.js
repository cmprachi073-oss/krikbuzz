import "dotenv/config";
import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";

mongoose.connect(process.env.MONGO_URI)
  .then(() => 
    console.log("✅ Database connected!"))
  .catch((err) => 
    console.log("❌ not Connected:", err.message));
 

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});


// --- PREDICTION + CHAT KA DATA ---
let predictions = []; // sabki prediction yahan save hogi
let chats = []; // chat messages yahan save honge

// --- MATCH KA DATA - Mini World ---
let match = {
  team1: "Mumbai Strikers",
  team2: "Delhi Blasters",
  score: 0,
  wickets: 0,
  balls: 0, // total legal balls
  overs: "0.0",
  striker: "Rohan",
  nonStriker: "Arjun",
  bowler: "Reyansh",
  lastBalls: [], // pichhli 6 balls
  commentary: [], // ball-by-ball list
  battingOrder: ["Rohan", "Arjun", "Vihaan", "Kabir", "Ishaan", "Yash", "Aryan", "Dev", "Ayaan", "Vivaan", "Reyansh"],
  nextBatter: 2, // 2 player pehle se batting pe hai
  bowlers: ["Reyansh", "Dev", "Ayaan", "Vivaan", "Kabir"],
  bowlerIndex: 0,
  status: "LIVE"
};

const outcomes = [0, 1, 1, 2, 4, 4, 6, "W", 0, 1];

function getOvers(balls) {
  return `${Math.floor(balls / 6)}.${balls % 6}`;
}

function makeCommentary(result, batter, bowler) {
  if (result === 4) return `${batter} ne ${bowler} ko zabardast CHOUKA mara!`;
  if (result === 6) return `${batter} ne lamba CHHAKKA mara! Ball stadium ke bahar!`;
  if (result === "W") return `${bowler} ne ${batter} ko OUT kar diya! Bowled!`;
  if (result === 0) return `${bowler} ki achhi ball, koi run nahi.`;
  return `${batter} ne ${result} run liya.`;
}

const server = createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

setInterval(() => {
  if (match.status !== "LIVE") return;

  const result = outcomes[Math.floor(Math.random() * outcomes.length)];
  let run = 0;

  if (result === "W") {
    match.wickets++;
    // Naya batter aayega
    if (match.nextBatter < 11) {
      match.striker = match.battingOrder[match.nextBatter];
      match.nextBatter++;
    }
  } else {
    run = result;
    match.score += run;
    // 1 ya 3 run pe striker change
    if (run === 1 || run === 3) {
      let temp = match.striker;
      match.striker = match.nonStriker;
      match.nonStriker = temp;
    }
  }

  match.balls++;
  match.overs = getOvers(match.balls);

  // Over khatam - Bowler change + Striker change
  if (match.balls % 6 === 0) {
    let temp = match.striker;
    match.striker = match.nonStriker;
    match.nonStriker = temp;
    match.bowlerIndex = (match.bowlerIndex + 1) % match.bowlers.length;
    match.bowler = match.bowlers[match.bowlerIndex];
  }

  const ballData = {
    over: match.overs,
    result: result,
    text: makeCommentary(result, match.striker, match.bowler),
    score: `${match.score}/${match.wickets}`
  };

  match.lastBalls.push(result);
  if (match.lastBalls.length > 6) match.lastBalls.shift();
  match.commentary.unshift(ballData); // sabse nayi ball sabse upar

  // 10 wicket ya 120 ball (20 over) pe match khatam
  if (match.wickets >= 10 || match.balls >= 120) {
    match.status = "COMPLETED";
  }

  io.emit("ball", ballData);
  io.emit("score", match);

}, 3000);

app.get("/api/matches/demo", (req, res) => {
  res.json(match);
});

// 1. Prediction karna
app.post("/api/predict", (req, res) => {
  const { user, guess } = req.body; // guess = 0,1,4,6,W
  predictions.push({ user, guess, time: new Date() });
  res.json({ ok: true, message: "Prediction lock ho gayi!" });
});

// 2. Saari predictions dekhna (Leaderboard ke liye)
app.get("/api/predictions", (req, res) => {
  res.json(predictions);
});

// 3. Chat message bhejna
app.post("/api/chat", (req, res) => {
  const { user, text } = req.body;
  const msg = { user, text, time: new Date().toLocaleTimeString() };
  chats.push(msg);
  io.emit("chat", msg); // sabko live bhej do
  res.json({ ok: true });
});

app.get("/api/chat", (req, res) => {
  res.json(chats);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log("Server started on", PORT));