import { PoseLandmarker, FilesetResolver, DrawingUtils }
  from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs";

import { LANGS, M, UNKNOWN, KB, POSE_KW, CARE_KW, GOOD_KW } from "./i18n.js";

const $ = id => document.getElementById(id);
const li = () => Number($("lang").value);

// ---------- pose rules ----------
const POSES = {
  tadasana: { name: "Tadasana (Mountain Pose)",    checks: [[m => m.kneeBent > 165, "legs"], [m => m.elbowMin > 160, "arms"], [m => m.tilt < 10, "upright"]] },
  vrikshasana: { name: "Vrikshasana (Tree Pose)",    checks: [[m => m.kneeStraight > 165, "straight1"], [m => m.kneeBent < 120, "bend"], [m => m.handsUp, "hands_up"], [m => m.tilt < 12, "upright"]] },
  virabhadrasana: { name: "Virabhadrasana II (Warrior Pose)",    checks: [[m => m.kneeStraight > 160, "straight1"], [m => m.kneeBent < 125, "lunge"], [m => m.armsLevel, "level"], [m => m.elbowMin > 155, "arms"]] },
  trikonasana: { name: "Trikonasana (Triangle Pose)",    checks: [[m => m.kneeBent > 160, "legs"], [m => m.tilt > 25, "tilt"], [m => m.elbowMin > 155, "arms"]] },
  downdog: { name: "Adho Mukha Svanasana (Downward Dog)",    checks: [[m => m.hipsHigh, "hips"], [m => m.elbowMin > 155, "arms"], [m => m.kneeBent > 150, "legs"]] },
  balasana: { name: "Balasana (Child's Pose)",    checks: [[m => m.kneeStraight < 70, "fold"], [m => m.torsoLow, "low"]] },
};

function angle(a, b, c) {
  const bax = a.x - b.x, bay = a.y - b.y, bcx = c.x - b.x, bcy = c.y - b.y;
  const cos = (bax * bcx + bay * bcy) / (Math.hypot(bax, bay) * Math.hypot(bcx, bcy) + 1e-9);
  return Math.acos(Math.max(-1, Math.min(1, cos))) * 180 / Math.PI;
}

function metrics(l) {
  const kl = angle(l[23], l[25], l[27]), kr = angle(l[24], l[26], l[28]);
  const sh = { x: (l[11].x + l[12].x) / 2, y: (l[11].y + l[12].y) / 2 };
  const hp = { x: (l[23].x + l[24].x) / 2, y: (l[23].y + l[24].y) / 2 };
  return {
    elbowMin: Math.min(angle(l[11], l[13], l[15]), angle(l[12], l[14], l[16])),
    kneeBent: Math.min(kl, kr), kneeStraight: Math.max(kl, kr),
    tilt: Math.atan2(Math.abs(sh.x - hp.x), Math.abs(sh.y - hp.y) + 1e-9) * 180 / Math.PI,
    handsUp: l[15].y < l[0].y && l[16].y < l[0].y,
    armsLevel: Math.max(Math.abs(l[15].y - l[11].y), Math.abs(l[16].y - l[12].y)) < 0.10,
    hipsHigh: hp.y < sh.y - 0.05,
    torsoLow: Math.abs(sh.y - hp.y) < 0.15,
  };
}

function evaluate(key, l) {
  if (!l || l.slice(11, 29).reduce((s, p) => s + (p.visibility ?? 0), 0) / 18 < 0.5)
    return { ok: false, accuracy: 0, msg: M.none };
  const m = metrics(l), checks = POSES[key].checks;
  const fails = checks.filter(([t]) => !t(m)).map(c => c[1]);
  const accuracy = Math.round(100 * (checks.length - fails.length) / checks.length);
  return { ok: !fails.length, accuracy, msg: fails.length ? M[fails[0]] : M.ok };
}

// ---------- UI ----------
for (const [k, p] of Object.entries(POSES)) $("pose").add(new Option(p.name, k));
LANGS.forEach((l, i) => $("lang").add(new Option(l.label, i)));
const showDesc = () => $("desc").textContent = KB[$("pose").value].how[li()];
$("pose").onchange = showDesc; $("lang").onchange = () => { showDesc(); lastSpoken = ""; }; showDesc();

let last = { accuracy: 0 }, lastSpoken = "", lastTime = 0;

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const cands = LANGS[li()].tts, vs = speechSynthesis.getVoices();
  const u = new SpeechSynthesisUtterance(text);
  let v = null;
  for (const c of cands) { v = vs.find(x => x.lang.toLowerCase().replace("_", "-").startsWith(c.toLowerCase().slice(0, 2))); if (v) break; }
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = cands[cands.length - 1];
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();

// ---------- progress (browser localStorage) ----------
function loadProgress() {
  let data = [];
  try { data = JSON.parse(localStorage.getItem("yogaResults") || "[]"); } catch {}
  $("prog").innerHTML = `<b>Completed sessions: ${data.length}</b><br>` +
    data.slice(-10).reverse().map(r => `${r.date} · ${r.pose} · ${r.accuracy}%`).join("<br>");
}
$("save").onclick = () => {
  let data = [];
  try { data = JSON.parse(localStorage.getItem("yogaResults") || "[]"); } catch {}
  data.push({ date: new Date().toLocaleString(), pose: $("pose").value, accuracy: last.accuracy });
  try { localStorage.setItem("yogaResults", JSON.stringify(data)); } catch {}
  loadProgress();
};
loadProgress();

// ---------- camera + MediaPipe ----------
const video = $("video"), canvas = $("canvas"), ctx = canvas.getContext("2d");
let landmarker, running = false, lastUi = 0;

$("start").onclick = async () => {
  $("start").disabled = true;
  $("fb").textContent = "Loading AI model…";
  try {
    if (!landmarker) {
      const vision = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
      landmarker = await PoseLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task", delegate: "GPU" },
        runningMode: "VIDEO", numPoses: 1,
      });
    }
    video.srcObject = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
    await video.play();
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    running = true; speak(" "); requestAnimationFrame(loop);
    $("fb").textContent = "Stand so your full body is visible.";
  } catch (e) {
    $("fb").textContent = "Could not start: " + e.message + " (allow camera access, use https or localhost)";
    $("start").disabled = false;
  }
};

function loop() {
  if (!running) return;
  const res = landmarker.detectForVideo(video, performance.now());
  const lm = res.landmarks && res.landmarks[0];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (lm) {
    const du = new DrawingUtils(ctx);
    du.drawConnectors(lm, PoseLandmarker.POSE_CONNECTIONS, { color: "#00e676", lineWidth: 3 });
    du.drawLandmarks(lm, { color: "#ff5252", radius: 3 });
  }
  const r = evaluate($("pose").value, lm);
  last = r;
  const now = performance.now();
  if (now - lastUi > 300) {
    lastUi = now;
    const text = r.msg[li()];
    $("acc").textContent = r.accuracy + "%";
    $("fb").textContent = text; $("fb").className = r.ok ? "ok" : "";
    if (text !== lastSpoken && now - lastTime > 3500) { speak(text); lastSpoken = text; lastTime = now; }
  }
  requestAnimationFrame(loop);
}

// ---------- voice / text questions (free knowledge-base assistant) ----------
function answer(q) {
  q = q.toLowerCase();
  let pose = Object.keys(POSE_KW).find(k => POSE_KW[k].some(w => q.includes(w)));
  const kind = CARE_KW.some(w => q.includes(w)) ? "care" : GOOD_KW.some(w => q.includes(w)) ? "good" : "how";
  if (!pose && kind !== "how") pose = $("pose").value;
  if (!pose) return UNKNOWN[li()];
  return POSES[pose].name + ": " + KB[pose][kind][li()];
}
function ask(q) {
  q = q.trim(); if (!q) return;
  const a = answer(q);
  $("ans").textContent = "🗣 " + q + "\n🤖 " + a;
  speak(a); lastTime = performance.now() + 8000; // let the answer finish before pose feedback speaks
}
$("askBtn").onclick = () => { ask($("q").value); $("q").value = ""; };
$("q").onkeydown = e => { if (e.key === "Enter") $("askBtn").click(); };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
$("mic").onclick = () => {
  if (!SR) { $("ans").textContent = "Voice input is not supported in this browser. Use Chrome or Edge, or type your question."; return; }
  const r = new SR(); r.lang = LANGS[li()].rec; r.interimResults = false;
  r.onresult = e => ask(e.results[0][0].transcript);
  r.onerror = e => $("ans").textContent = "Mic error: " + e.error;
  r.onend = () => $("mic").textContent = "🎤 Ask by voice";
  $("mic").textContent = "🎙 Listening…"; r.start();
};
