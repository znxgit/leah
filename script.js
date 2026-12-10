const START_DATE = "2026-11-01T05:47:00+03:00";

const SFX_VOLUME = 0.04;

const $ = (s) => document.querySelector(s);
const HEART = (c, s) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path fill="${c}" d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg>`;
const COLORS = ["#f7a1bf", "#e8648d", "#ffc2d6", "#c9e4f2", "#ffe27a"];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

const reasons = [
  [
    "Your kindness",
    "Even after everything you’ve been through, you still choose to be kind. You have so much good in you, it's one of my favorite things about you.",
  ],
  [
    "Your sweetness",
    "There’s something so naturally sweet about you. Even the little things you say, the small things you do, always manage to make me smile like an idiot.",
  ],
  [
    "Your voice",
    "I could listen to you talk forever. The sound of your voice, the tone of your words, it's so soothing to me.",
  ],
  [
    "Your thoughtfulness",
    "You notice even the smallest things, you care so much. It's something I cherish deeply.",
  ],
  [
    "Your presence",
    "Just being in your presence brings me so much peace and joy. You make even the smallest moments feel precious.",
  ],
  [
    "Your habits",
    "I love all of your little habits, the way you act silly sometimes, the way you act cute. I love all of it.",
  ],
  [
    "Your warmth",
    "You have so much warmth in you, it makes my heart feel full. I will never take it for granted.",
  ],
  [
    "Your strength",
    "You’ve been through things that could have changed you for the worse, but you still choose to be kind, caring, and good to the people around you. I'm so proud of you for how far you've come.",
  ],
  [
    "Your face",
    "Every time I see you, I fall in love all over again. You are the most beautiful girl I've ever seen, and I'm so lucky I get to see so many sides of you.",
  ],
  [
    "Just you",
    "I love just you. I don't love you for what you can do, or for what you can give. I love you for you, Leah.",
  ],
];
$("#reasons").innerHTML = reasons
  .map(
    ([f, b], i) =>
      `<div class="card"><div class="card-in"><div class="cf">${i + 1}. ${f}</div><div class="cb">${b}</div></div></div>`,
  )
  .join("");
document
  .querySelectorAll(".card")
  .forEach((c) => (c.onclick = () => c.classList.toggle("flip")));

const photos = [
  "H7Od25Y.jpeg",
  "vETxs6W.png",
  "gObrZSY.jpeg",
  "JM64mjS.jpeg",
  "fQaSy2P.jpeg",
  "AxxqGJ7.jpeg",
  "GS62U53.png",
  "gDArMrp.png",
  "6DS06ne.jpeg",
  "Zrau7sd.jpeg",
  "QUeuGZM.jpeg",
  "a8bDHYm.jpeg",
];
// Photo captions
const caps = [
  "my pretty girl <3",
  "pickling together",
  "the most beautiful girl ever",
  "just the two of us",
  "ooh sexy mama",
  "pretty girl with pretty flowers",
  "two roblox chuds",
  "niche archive vampires",
  "james and you",
  "baby leah",
  "my good kitty",
  "speed face",
];
$("#gallery").innerHTML = photos
  .map(
    (p, i) =>
      `<div class="pol"><img loading="lazy" src="https://i.imgur.com/${p}" alt="Memory ${i + 1}" /><span>${caps[i] || ""}</span></div>`,
  )
  .join("");

/* Music */
const bgm = $("#bgm"),
  mb = $("#musicBtn");
bgm.volume = 0.07;
const label = () => (mb.textContent = bgm.paused ? "music: off" : "music: on");
mb.onclick = () => (bgm.paused ? bgm.play() : bgm.pause());
bgm.onplay = bgm.onpause = label;

/* Intro */
$("#envelope").onclick = (e) => {
  e.currentTarget.classList.add("open");
  bgm.play().catch(() => {});
  setTimeout(() => {
    $("#intro").classList.add("gone");
    $("#site").classList.remove("hidden");
    setTimeout(reveal, 200);
    setInterval(drop, 600);
  }, 900);
};
function reveal() {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  document.querySelector(".hero").style.opacity = 1;
}

/* Counter */
if (START_DATE) {
  const el = $("#counter");
  el.hidden = false;
  const u = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const t = () => {
    const mins = Math.max(
      0,
      Math.floor((Date.now() - new Date(START_DATE)) / 60000),
    );
    el.textContent = `${u(Math.floor(mins / 1440), "day")}, ${u(Math.floor(mins / 60) % 24, "hour")} and ${u(mins % 60, "minute")} since we met`;
  };
  t();
  setInterval(t, 1000); //
}

/* Falling paper hearts, cursor trail, confetti */
function drop() {
  if (document.hidden) return;
  const h = document.createElement("div");
  h.className = "fh";
  const t = 8 + Math.random() * 6;
  h.innerHTML = HEART(pick(COLORS), 14 + Math.random() * 18);
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = t + "s";
  h.style.opacity = 0.7;
  $(".floating").appendChild(h);
  setTimeout(() => h.remove(), t * 1000);
}
let last = 0;
addEventListener("pointermove", (e) => {
  if (Date.now() - last < 80) return;
  last = Date.now();
  const s = document.createElement("div");
  s.className = "spark";
  s.innerHTML = HEART(pick(COLORS), 12);
  s.style.left = e.clientX + "px";
  s.style.top = e.clientY + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
});
function confetti(n) {
  for (let i = 0; i < n; i++) {
    const c = document.createElement("div");
    c.className = "conf";
    const t = 2.5 + Math.random() * 3;
    c.innerHTML =
      Math.random() > 0.4
        ? HEART(pick(COLORS), 14 + Math.random() * 16)
        : `<svg width="10" height="14"><rect width="10" height="14" fill="${pick(COLORS)}"/></svg>`;
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = t + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), t * 1000);
  }
}

/* Lightbox */
const pols = [...document.querySelectorAll(".pol")],
  lb = $("#lightbox"),
  lbImg = $("#lbImg");
let idx = 0;
const show = (i) => {
  idx = (i + pols.length) % pols.length;
  lbImg.src = pols[idx].querySelector("img").src;
  lb.classList.add("show");
};
pols.forEach((p, i) => (p.onclick = () => show(i)));
$(".lbp").onclick = (e) => {
  e.stopPropagation();
  show(idx - 1);
};
$(".lbn").onclick = (e) => {
  e.stopPropagation();
  show(idx + 1);
};
lb.onclick = () => {
  lb.classList.remove("show");
  lbImg.src = "";
};
addEventListener("keydown", (e) => {
  if (!lb.classList.contains("show")) return;
  if (e.key === "ArrowLeft") show(idx - 1);
  else if (e.key === "ArrowRight") show(idx + 1);
  else if (e.key === "Escape") lb.click();
});
let sx = 0;
lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), {
  passive: true,
});
lb.addEventListener(
  "touchend",
  (e) => {
    const d = e.changedTouches[0].clientX - sx;
    if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1));
  },
  { passive: true },
);

/* The question */
const popup = $("#popup"),
  overlay = $("#overlay"),
  no = $("#noBtn"),
  yes = $("#yesBtn"),
  msg = $("#popupMsg");
const lines = [
  "are you sure?",
  "please?",
  "pretty please?",
  "think about this carefully",
  "please god please please please no",
  "if you click no, this will explode",
];
let dodges = 0,
  scale = 1;
const toggle = (on) =>
  (popup.style.display = overlay.style.display = on ? "block" : "none");
function resetPopup() {
  dodges = 0;
  scale = 1;
  msg.textContent = "";
  yes.style.transform = "";
  no.style.cssText = "";
}
function openPopup(text) {
  resetPopup();
  toggle(true);
  if (text) msg.textContent = text;
}
function closePopup() {
  toggle(false);
  resetPopup();
}
$("#surpriseBtn").onclick = () => openPopup();
$("#closeBtn").onclick = closePopup;
overlay.onclick = closePopup;
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && popup.style.display === "block") closePopup();
});

function dodge() {
  if (dodges >= 6) return;
  msg.textContent = lines[Math.min(dodges++, lines.length - 1)];
  scale = Math.min(1.7, scale + 0.12);
  yes.style.transform = `scale(${scale})`;
  const r = popup.getBoundingClientRect();
  no.style.position = "absolute";
  no.style.left = Math.random() * (r.width - 100) + "px";
  no.style.top = Math.random() * (r.height - 60) + "px";
}
no.addEventListener("pointerenter", dodge);
no.addEventListener(
  "touchstart",
  (e) => {
    if (dodges < 6) {
      e.preventDefault();
      dodge();
    }
  },
  { passive: false },
);

const sfx = (id) => {
  const a = document.getElementById(id);
  a.volume = SFX_VOLUME;
  a.currentTime = 0;
  a.play().catch(() => {});
};
function respond(src, text, ms, done) {
  $("#respImg").src = src;
  $("#respText").textContent = text;
  $("#response").classList.add("show");
  if (ms)
    setTimeout(() => {
      $("#response").classList.remove("show");
      done && done();
    }, ms);
}
no.onclick = () => {
  sfx("noAudio");
  closePopup();
  respond(
    "sad.gif",
    "oh... you hate me and want me to die and go to hell",
    3000,
    () => openPopup("try again, please?"),
  );
};
yes.onclick = () => {
  sfx("yesAudio");
  closePopup();
  respond("happy.gif", "OH YAH, I'M THE LUCKIEST GUY IN THE WORLD :3");
  const end = Date.now() + 6000;
  (function rain() {
    confetti(14);
    if (Date.now() < end) setTimeout(rain, 400);
  })();
  $("#response").addEventListener(
    "click",
    () => $("#response").classList.remove("show"),
    { once: true },
  );
};
