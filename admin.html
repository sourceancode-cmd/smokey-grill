<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Smokey Grill — Orders Admin</title>
<link rel="icon" href="favicon.png" type="image/png">
<meta name="robots" content="noindex,nofollow">
<style>
:root{--bg:#14100d;--bg2:#1d1712;--card:#241b14;--cream:#f7ead9;--muted:#cbb99f;--orange:#f07300;--copper:#c97b3f;--gold:#ffb347;--green:#3fae5a;--red:#d64541;--line:#3a2c20}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--cream);line-height:1.5}
.wrap{max-width:1000px;margin:0 auto;padding:20px 16px 60px}
header{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:22px}
header img{width:56px;height:56px;border-radius:50%}
h1{font-size:1.5rem}
.sub{color:var(--muted)}
.spacer{margin-left:auto;display:flex;gap:10px;flex-wrap:wrap}
button{font:inherit;cursor:pointer;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--cream);padding:9px 18px;font-weight:700}
button.primary{background:linear-gradient(135deg,var(--orange),#c24e00);color:#fff;border:0}
button.accept{background:#17301d;color:#7ed491;border-color:#2c5c39}
button.reject{background:#3a1714;color:#ff9d99;border-color:#6e2a25}
button.complete{background:#2e1d10;color:var(--gold);border-color:var(--copper)}
:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px;margin-bottom:22px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px}
.stat b{font-size:1.7rem;display:block;color:var(--gold)}
.stat span{color:var(--muted);font-size:.9rem}
.order{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px;margin-bottom:16px}
.order.new{border-color:var(--orange);box-shadow:0 0 0 2px rgba(240,115,0,.35)}
.order.flash{animation:flash 1s ease 3}
@keyframes flash{50%{background:#3d2410}}
.order-head{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:10px}
.ref{font-weight:800;font-size:1.1rem}
.badge{border-radius:999px;padding:3px 12px;font-size:.8rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em}
.badge.new{background:var(--orange);color:#fff}
.badge.accepted{background:#17301d;color:#7ed491}
.badge.rejected{background:#3a1714;color:#ff9d99}
.badge.completed{background:#2e1d10;color:var(--gold)}
.badge.dinein{background:#123a3a;color:#5eead4;border:1px solid #2dd4bf}
.when{color:var(--muted);margin-left:auto;font-size:.92rem}
.items{margin:10px 0;padding-left:20px}
.items li{margin:3px 0}
.variant{color:var(--gold);font-weight:600}
.note{color:var(--muted);font-style:italic}
.allergy{background:#3a1714;border:1px solid #6e2a25;color:#ffb3ae;border-radius:10px;padding:10px 14px;margin:10px 0;font-weight:700}
.meta{color:var(--muted)}
.meta a{color:var(--gold)}
.total{font-size:1.2rem;font-weight:800;margin-top:10px}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
#loginBox{max-width:420px;margin:8vh auto;background:var(--bg2);border:1px solid var(--line);border-radius:20px;padding:30px;text-align:center}
#loginBox img{width:90px;height:90px;border-radius:50%;margin-bottom:14px}
.field{text-align:left;margin-bottom:14px}
.field label{display:block;font-weight:700;margin-bottom:6px}
input{width:100%;background:#171310;border:1px solid var(--line);color:var(--cream);border-radius:10px;padding:12px 14px;font-size:1rem;font-family:inherit}
#loginMsg{color:#ff9d99;margin-top:12px;min-height:1.4em}
.empty{text-align:center;color:var(--muted);padding:50px 0}
.tabs{display:flex;gap:8px;margin-bottom:18px;flex-wrap:wrap}
.tab.on{background:var(--orange);color:#fff;border-color:var(--orange)}

a.btnlink{display:inline-block;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--cream);padding:9px 18px;font-weight:700;text-decoration:none}
header a.home-link{display:flex;align-items:center;gap:14px;color:inherit;text-decoration:none}
.menu-tools{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.menu-tools input,.menu-tools select{width:auto;flex:1;min-width:160px}
select,textarea{width:100%;background:#171310;border:1px solid var(--line);color:var(--cream);border-radius:10px;padding:12px 14px;font-size:1rem;font-family:inherit}
.mi{display:flex;gap:14px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:10px;flex-wrap:wrap}
.mi img{width:56px;height:56px;object-fit:cover;border-radius:10px}
.mi .info{flex:1;min-width:180px}
.mi .info b{display:block}
.mi .cat{color:var(--muted);font-size:.88rem}
.mi.off{opacity:.55}
.mi .price{font-weight:800;color:var(--gold)}
.mi .acts{display:flex;gap:8px;flex-wrap:wrap}
.mi .acts button{padding:7px 14px;font-size:.9rem}
.badge.hiddenb{background:#3a1714;color:#ff9d99}
.badge.customb{background:#17301d;color:#7ed491}
.badge.editedb{background:#2e1d10;color:var(--gold)}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.7);display:none;align-items:flex-start;justify-content:center;overflow-y:auto;padding:24px 14px;z-index:50}
.modal.open{display:flex}
.modal-box{background:var(--bg2);border:1px solid var(--line);border-radius:20px;width:min(560px,100%);padding:24px}
.modal-box h2{margin-bottom:16px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:560px){.grid2{grid-template-columns:1fr}}
.check{display:flex;gap:10px;align-items:center;font-weight:700;margin:6px 0 14px}
.check input{width:auto;transform:scale(1.3)}
#menuImgPreview{width:90px;height:90px;object-fit:cover;border-radius:12px;margin-top:8px}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(80px);background:#2e1d10;color:var(--cream);border:1px solid var(--copper);border-radius:999px;padding:12px 22px;font-weight:700;transition:transform .25s;z-index:60;max-width:92vw;text-align:center}
.toast.show{transform:translateX(-50%)}
.set-card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px;margin-bottom:18px}
.set-card h2{font-size:1.15rem;margin-bottom:6px}
.set-card .hint{color:var(--muted);font-size:.92rem;margin-bottom:14px}
.offer-row{border:1px solid var(--line);border-radius:14px;padding:14px;margin-bottom:12px;background:var(--bg2)}
.offer-row.off{opacity:.55}
.offer-head{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
.offer-head .acts{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}
.offer-head .acts button{padding:6px 12px;font-size:.88rem}
.hours-row{display:grid;grid-template-columns:110px 1fr 1fr;gap:10px;align-items:center;margin-bottom:8px}
.hours-row b{font-weight:700}
@media(max-width:560px){.hours-row{grid-template-columns:84px 1fr 1fr}}
</style>
</head>
<body>
<div class="wrap">
  <!-- LOGIN -->
  <div id="loginBox">
    <img src="logo.png" alt="Smokey Grill logo">
    <h1>Orders Admin</h1>
    <p class="sub" style="margin:8px 0 20px">Sign in to see live website orders.</p>
    <p style="margin-bottom:18px"><a href="index.html" style="color:var(--gold);font-weight:700">← Back to website</a></p>
    <form id="loginForm">
      <div class="field"><label for="email">Email</label><input id="email" type="email" autocomplete="username" required></div>
      <div class="field"><label for="password">Password</label><input id="password" type="password" autocomplete="current-password" required></div>
      <button class="primary" type="submit" style="width:100%;padding:13px">Sign in</button>
      <p id="loginMsg" role="alert"></p>
    </form>
  </div>

  <!-- ADMIN -->
  <div id="adminBox" hidden>
    <header>
      <a class="home-link" href="index.html" title="Go to website home page">
        <img src="logo.png" alt="Smokey Grill logo">
        <div><h1>Smokey Grill — Live Orders</h1><p class="sub" id="connStatus">Listening for orders… keep this page open in the shop.</p></div>
      </a>
      <div class="spacer">
        <a class="btnlink" href="index.html">View website</a>
        <button id="muteBtn" type="button">Sound: On</button>
        <button id="signOutBtn" type="button">Sign out</button>
      </div>
    </header>
    <div class="stats">
      <div class="stat"><b id="statNew">0</b><span>New orders waiting</span></div>
      <div class="stat"><b id="statToday">0</b><span>Orders today</span></div>
      <div class="stat"><b id="statRevenue">£0.00</b><span>Takings today (accepted/completed)</span></div>
    </div>
    <div class="tabs" role="tablist" aria-label="Filter orders">
      <button class="tab on" data-tab="active" type="button">Active</button>
      <button class="tab" data-tab="new" type="button">New</button>
      <button class="tab" data-tab="all" type="button">All</button>
      <button class="tab" data-tab="dinein" type="button">Dine-in</button>
      <button class="tab" data-tab="bookings" type="button">Table bookings</button>
      <button class="tab" data-tab="menu" type="button">Menu</button>
      <button class="tab" data-tab="settings" type="button">Offers &amp; Settings</button>
    </div>
    <div id="ordersList"><p class="empty">Loading orders…</p></div>
    <div id="menuBox" hidden>
      <div class="menu-tools">
        <input id="menuSearch" type="search" placeholder="Search dishes…" aria-label="Search dishes">
        <select id="menuCatFilter" aria-label="Filter by category"></select>
        <button class="primary" id="addItemBtn" type="button">+ Add new item</button>
      </div>
      <p class="sub" id="menuMsg" style="margin-bottom:12px"></p>
      <div id="menuList"></div>
    </div>
    <div id="settingsBox" hidden>
      <p class="sub" id="settingsMsg" style="margin-bottom:14px">Loading settings…</p>

      <div class="set-card">
        <h2>Special offers</h2>
        <p class="hint">These are the offer cards on the website homepage. Switch one off to hide it without deleting it. Use ↑ ↓ to change the order.</p>
        <div id="offersList"></div>
        <button class="primary" id="addOfferBtn" type="button">+ Add new offer</button>
      </div>

      <div class="set-card">
        <h2>Discount code</h2>
        <p class="hint">Customers type this code in the basket. Switch it off to stop the discount everywhere on the site.</p>
        <label class="check"><input type="checkbox" id="setDiscEnabled"> Discount code is ON</label>
        <div class="grid2">
          <div class="field"><label for="setDiscCode">Code</label><input id="setDiscCode" style="text-transform:uppercase" placeholder="e.g. DIRECT25"></div>
          <div class="field"><label for="setDiscPercent">Percent off (%)</label><input id="setDiscPercent" type="number" min="0" max="100" step="1"></div>
        </div>
        <div class="field"><label for="setDiscLabel">Message shown when applied</label><input id="setDiscLabel" placeholder="e.g. 25% off your first online order"></div>
      </div>

      <div class="set-card">
        <h2>Order types</h2>
        <p class="hint">Choose how customers can order on the website. Switch one off to hide it at checkout (at least one must stay on).</p>
        <label class="check"><input type="checkbox" id="setTypeDelivery"> Delivery</label>
        <label class="check"><input type="checkbox" id="setTypeCollection"> Collection</label>
        <label class="check"><input type="checkbox" id="setTypeDineIn"> Dine-in (order food to eat in — no delivery fee, no minimum)</label>
      </div>

      <div class="set-card">
        <h2>Shop settings</h2>
        <p class="hint">Phone and email appear across the website; order email copies also go to this email address.</p>
        <div class="grid2">
          <div class="field"><label for="setPhone">Phone number</label><input id="setPhone" type="tel" placeholder="01692 780 789"></div>
          <div class="field"><label for="setEmail">Email</label><input id="setEmail" type="email" placeholder="info@smokeygrill.uk"></div>
          <div class="field"><label for="setMinOrder">Minimum delivery order (£)</label><input id="setMinOrder" type="number" min="0" step="0.50"></div>
          <div class="field"><label for="setFeeNR12">Delivery fee — NR12 (£)</label><input id="setFeeNR12" type="number" min="0" step="0.10"></div>
        </div>
        <div class="field"><label for="setAnnouncement">Announcement for the scrolling top bar (optional)</label>
          <input id="setAnnouncement" placeholder="e.g. Now delivering to Potter Heigham! — leave blank for none"></div>
      </div>

      <div class="set-card">
        <h2>Opening hours</h2>
        <p class="hint">Used for the Open/Closed badge, the hours table and checkout time slots.</p>
        <div id="hoursList"></div>
      </div>

      <div class="actions" style="margin-bottom:30px">
        <button class="primary" id="saveSettingsBtn" type="button" style="padding:13px 30px">Save offers &amp; settings</button>
        <button id="resetSettingsBtn" type="button">Restore defaults</button>
      </div>
      <p class="sub">Saving updates the live website straight away. “Restore defaults” only fills the form with the original values — press Save to apply them.</p>
    </div>
  </div>
</div>


<div class="modal" id="itemModal" role="dialog" aria-modal="true" aria-labelledby="itemModalTitle">
  <div class="modal-box">
    <h2 id="itemModalTitle">Edit item</h2>
    <form id="itemForm">
      <div class="field"><label for="fName">Dish name *</label><input id="fName" required></div>
      <div class="grid2">
        <div class="field"><label for="fCat">Category</label><select id="fCat"></select></div>
        <div class="field"><label for="fNewCat">…or new category</label><input id="fNewCat" placeholder="Leave blank to use dropdown"></div>
      </div>
      <div class="field"><label for="fPrice">Price * (e.g. £9.95, or range £9.95 – £15.95)</label><input id="fPrice" required placeholder="£9.95"></div>
      <div class="field"><label for="fDesc">Description</label><textarea id="fDesc" rows="3"></textarea></div>
      <div class="field"><label for="fAllergens">Allergens (separate with ; e.g. Dairy; Gluten; Vegetarian)</label><input id="fAllergens"></div>
      <div class="field"><label for="fImg">Photo (from images folder)</label><select id="fImg"></select>
        <img id="menuImgPreview" alt="Dish photo preview" onerror="this.src='logo.png'"></div>
      <div class="field"><label for="fImgUrl">…or paste photo URL (overrides dropdown)</label><input id="fImgUrl" placeholder="https://…"></div>
      <label class="check"><input type="checkbox" id="fAvailable" checked> Available on website</label>
      <div class="actions">
        <button class="primary" type="submit" id="fSave">Save item</button>
        <button type="button" id="fCancel">Cancel</button>
        <button type="button" id="fRestore" class="complete" hidden>Restore original</button>
      </div>
      <p id="fMsg" role="alert" style="color:#ff9d99;margin-top:12px"></p>
    </form>
  </div>
</div>
<div class="toast" id="toast" role="status"></div>
<script type="module">
import firebaseConfig from './firebase-config.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, collection, query, orderBy, limit, onSnapshot, doc, getDoc, updateDoc, setDoc, addDoc, deleteDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { MENU as BASE_MENU, IMAGE_OPTIONS, SITE_CONFIG, mergeSettings } from './menu-data.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const $ = s => document.querySelector(s);
const money = n => "£" + Number(n||0).toFixed(2);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

let orders = [], bookings = [], tab = "active", muted = false;
let knownIds = null; // null until first snapshot (so old orders don't beep)

/* sound alert */
let audioCtx = null;
function beep(){
  if (muted) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.35, 0.7].forEach(t => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = 880; o.type = "sine";
      g.gain.setValueAtTime(0.25, audioCtx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + t + 0.3);
      o.connect(g).connect(audioCtx.destination);
      o.start(audioCtx.currentTime + t); o.stop(audioCtx.currentTime + t + 0.32);
    });
  } catch(e){ console.warn("beep failed", e); }
}
$("#muteBtn").onclick = () => { muted = !muted; $("#muteBtn").textContent = "Sound: " + (muted ? "Off" : "On"); };

/* auth */
$("#loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  $("#loginMsg").textContent = "";
  try { await signInWithEmailAndPassword(auth, $("#email").value.trim(), $("#password").value); }
  catch(err){ $("#loginMsg").textContent = "Sign-in failed. Check the email and password, and that the admin user exists in Firebase Authentication."; }
});
$("#signOutBtn").onclick = async () => { try { await signOut(auth); } catch(e){} location.href = "index.html"; };

let unsubOrders = null, unsubBookings = null;
onAuthStateChanged(auth, user => {
  $("#loginBox").hidden = !!user;
  $("#adminBox").hidden = !user;
  if (user && !unsubOrders){ startListening(); startMenuListening(); loadSettingsAdmin(); }
  if (!user){ if (unsubOrders) unsubOrders(); if (unsubBookings) unsubBookings(); if (unsubOverrides) unsubOverrides(); if (unsubCustom) unsubCustom(); unsubOrders = unsubBookings = unsubOverrides = unsubCustom = null; knownIds = null; }
});

function startListening(){
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"), limit(100));
  unsubOrders = onSnapshot(q, snap => {
    const fresh = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    if (knownIds !== null){
      const newOnes = fresh.filter(o => !knownIds.has(o.id) && o.status === "new");
      if (newOnes.length){
        beep();
        document.title = `(${newOnes.length}) NEW ORDER — Smokey Grill`;
        setTimeout(() => document.title = "Smokey Grill — Orders Admin", 15000);
      }
    }
    knownIds = new Set(fresh.map(o => o.id));
    orders = fresh;
    render();
  }, err => {
    $("#connStatus").textContent = "Could not load orders: " + err.message + " (check Firestore rules — see README).";
  });
  const qb = query(collection(db, "bookings"), orderBy("createdAt", "desc"), limit(50));
  unsubBookings = onSnapshot(qb, snap => {
    bookings = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    if (tab === "bookings") render();
  }, () => {});
}

document.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
  tab = b.dataset.tab;
  document.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("on", x === b));
  render();
});

function isToday(o){
  const d = o.createdAt?.toDate ? o.createdAt.toDate() : (o.createdAtISO ? new Date(o.createdAtISO) : null);
  if (!d) return false;
  const now = new Date();
  return d.getFullYear()===now.getFullYear() && d.getMonth()===now.getMonth() && d.getDate()===now.getDate();
}
function whenText(o){
  const d = o.createdAt?.toDate ? o.createdAt.toDate() : (o.createdAtISO ? new Date(o.createdAtISO) : null);
  return d ? d.toLocaleString("en-GB", {day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) : "";
}
async function setStatus(id, status, coll="orders"){
  try { await updateDoc(doc(db, coll, id), { status }); }
  catch(e){ alert("Could not update: " + e.message); }
}
window.__setStatus = setStatus;

function orderCard(o){
  const items = (o.items||[]).map(i =>
    `<li><strong>${i.qty} × ${esc(i.name)}</strong>${i.variant?` <span class="variant">(${esc(i.variant)})</span>`:""} — ${money(i.price*i.qty)}${i.note?`<div class="note">Note: ${esc(i.note)}</div>`:""}</li>`).join("");
  const c = o.customer || {};
  return `<article class="order ${o.status==="new"?"new flash":""}">
    <div class="order-head">
      <span class="ref">${esc(o.reference || o.id.slice(0,6))}</span>
      <span class="badge ${esc(o.status||"new")}">${esc(o.status||"new")}</span>
      ${o.type==="dine-in" || o.orderType==="Dine-in"
        ? `<span class="badge dinein">DINE-IN · ${esc(o.guests||"?")} guest${o.guests===1?"":"s"} · ${esc(o.dineDate||"")} ${esc(o.dineTime||"")}</span>`
        : `<span class="badge" style="background:#33261a;color:var(--gold)">${esc(o.orderType||"")}</span>`}
      <span class="when">${whenText(o)} · ${esc(o.time||"")}</span>
    </div>
    <p class="meta"><strong style="color:var(--cream)">${esc(c.name||"")}</strong> ·
      <a href="tel:${esc((c.phone||"").replace(/\s/g,""))}">${esc(c.phone||"")}</a>${c.email?` · ${esc(c.email)}`:""}</p>
    ${o.orderType==="Delivery" ? `<p class="meta">Deliver to: <strong style="color:var(--cream)">${esc(o.address||"")}, ${esc(o.postcode||"")}</strong></p>`
      : (o.type==="dine-in" || o.orderType==="Dine-in")
      ? `<p class="meta">Dine-in table for <strong style="color:var(--cream)">${esc(o.guests||"?")} guest${o.guests===1?"":"s"} on ${esc(o.dineDate||"")} at ${esc(o.dineTime||"")}</strong>${o.tablePreference?` · ${esc(o.tablePreference)}`:""} · pay at restaurant</p>`
      : `<p class="meta">Collection from shop</p>`}
    <ul class="items">${items}</ul>
    ${o.allergyNotes ? `<div class="allergy">ALLERGY / NOTES: ${esc(o.allergyNotes)}</div>` : ""}
    <p class="meta">Subtotal ${money(o.subtotal)}${o.discount?` · Discount −${money(o.discount)} (${esc(o.discountCode||"")})`:""}${o.deliveryFee?` · Delivery ${money(o.deliveryFee)}`:""} · ${esc(o.payment||"")}</p>
    <p class="total">Total: ${money(o.total)}</p>
    <div class="actions">
      ${o.status==="new" ? `<button class="accept" onclick="__setStatus('${o.id}','accepted')">Accept order</button>
                             <button class="reject" onclick="__setStatus('${o.id}','rejected')">Reject</button>` : ""}
      ${o.status==="accepted" ? `<button class="complete" onclick="__setStatus('${o.id}','completed')">Mark completed</button>
                                  <button class="reject" onclick="__setStatus('${o.id}','rejected')">Reject</button>` : ""}
    </div>
  </article>`;
}
function bookingCard(b){
  return `<article class="order ${b.status==="new"?"new":""}">
    <div class="order-head"><span class="ref">Table booking</span>
      <span class="badge ${esc(b.status||"new")}">${esc(b.status||"new")}</span>
      <span class="when">${whenText(b)}</span></div>
    <p class="meta"><strong style="color:var(--cream)">${esc(b.name||"")}</strong> ·
      <a href="tel:${esc((b.phone||"").replace(/\s/g,""))}">${esc(b.phone||"")}</a></p>
    <p class="total">${esc(b.partySize)} guests · ${esc(b.date)} at ${esc(b.time)}</p>
    <div class="actions">
      ${b.status==="new" ? `<button class="accept" onclick="__setStatus('${b.id}','accepted','bookings')">Accept</button>
                             <button class="reject" onclick="__setStatus('${b.id}','rejected','bookings')">Reject</button>` : ""}
      ${b.status==="accepted" ? `<button class="complete" onclick="__setStatus('${b.id}','completed','bookings')">Mark completed</button>` : ""}
    </div>
  </article>`;
}
function render(){
  $("#menuBox").hidden = tab !== "menu";
  $("#settingsBox").hidden = tab !== "settings";
  $("#ordersList").hidden = tab === "menu" || tab === "settings";
  if (tab === "menu") renderMenuAdmin();
  $("#statNew").textContent = orders.filter(o=>o.status==="new").length;
  const today = orders.filter(isToday);
  $("#statToday").textContent = today.length;
  $("#statRevenue").textContent = money(today.filter(o=>["accepted","completed"].includes(o.status)).reduce((s,o)=>s+Number(o.total||0),0));
  const box = $("#ordersList");
  if (tab === "bookings"){
    box.innerHTML = bookings.length ? bookings.map(bookingCard).join("") : `<p class="empty">No table bookings yet.</p>`;
    return;
  }
  let list = orders;
  if (tab === "active") list = orders.filter(o=>["new","accepted"].includes(o.status));
  if (tab === "new") list = orders.filter(o=>o.status==="new");
  if (tab === "dinein") list = orders.filter(o=>o.type==="dine-in" || o.orderType==="Dine-in");
  box.innerHTML = list.length ? list.map(orderCard).join("") : `<p class="empty">No orders here yet. New website orders will appear automatically with a sound alert.</p>`;
}

/* ================= MENU MANAGEMENT =================
   Built-in items come from menu-data.js. Edits are saved to Firestore:
   menuOverrides/{itemId} for built-in items, customItems for added items.
   The website merges these on load. Hidden/unavailable items disappear
   from the website but stay here so they can be brought back. */
let overrides = {}, customItems = [], menuLoaded = false;
let unsubOverrides = null, unsubCustom = null;
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),3200); }
function permMsg(e){
  return /permission/i.test(e.message||"")
    ? "Permission denied — please update the Firestore rules (menuOverrides + customItems) as shown in the README, then try again."
    : "Could not save: " + e.message;
}
function startMenuListening(){
  unsubOverrides = onSnapshot(collection(db,"menuOverrides"), snap => {
    overrides = {}; snap.forEach(d => overrides[d.id] = d.data());
    menuLoaded = true; if (tab==="menu") renderMenuAdmin();
  }, err => { $("#menuMsg").textContent = "Could not load menu edits: " + err.message + " — check Firestore rules (see README)."; });
  unsubCustom = onSnapshot(collection(db,"customItems"), snap => {
    customItems = snap.docs.map(d => ({ docId:d.id, ...d.data() }));
    menuLoaded = true; if (tab==="menu") renderMenuAdmin();
  }, err => { $("#menuMsg").textContent = "Could not load added items: " + err.message + " — check Firestore rules (see README)."; });
}
function adminMenuItems(){
  const built = BASE_MENU.map(i => {
    const o = overrides[i.id];
    return { ...i, ...(o||{}), id:i.id, custom:false, edited:!!o,
             hidden:!!(o&&o.hidden), available: !(o&&o.available===false) };
  });
  const cust = customItems.map(c => ({
    id:"custom-"+c.docId, docId:c.docId, custom:true, edited:false,
    c:c.c||"Specials", n:c.n||"", p:c.p||"", d:c.d||"", a:c.a||"", img:c.img||"logo.png",
    hidden:!!c.hidden, available:c.available!==false
  }));
  return [...built, ...cust];
}
function menuCategories(){
  return [...new Set(adminMenuItems().map(i=>i.c))];
}
function fillCatSelects(){
  const cats = menuCategories();
  const cur = $("#menuCatFilter").value;
  $("#menuCatFilter").innerHTML = `<option value="">All categories</option>` +
    cats.map(c=>`<option${c===cur?" selected":""}>${esc(c)}</option>`).join("");
  $("#fCat").innerHTML = cats.map(c=>`<option>${esc(c)}</option>`).join("");
}
function renderMenuAdmin(){
  fillCatSelects();
  const q = $("#menuSearch").value.trim().toLowerCase();
  const cat = $("#menuCatFilter").value;
  const all = adminMenuItems();
  const list = all.filter(i => (!cat || i.c===cat) &&
    (!q || (i.n+" "+i.c+" "+i.d).toLowerCase().includes(q)));
  $("#menuMsg").textContent = (menuLoaded ? "" : "Loading menu edits… ") +
    list.length + " of " + all.length + " dishes shown. Changes appear on the website straight away.";
  $("#menuList").innerHTML = list.length ? list.map(i => `
    <div class="mi${(i.hidden||!i.available)?" off":""}">
      <img src="${esc(i.img)}" alt="" loading="lazy" onerror="this.src='logo.png'">
      <div class="info"><b>${esc(i.n)}</b>
        <span class="cat">${esc(i.c)}</span>
        ${i.custom?'<span class="badge customb">Added</span>':""}
        ${i.edited&&!i.hidden?'<span class="badge editedb">Edited</span>':""}
        ${i.hidden?'<span class="badge hiddenb">Hidden</span>':(!i.available?'<span class="badge hiddenb">Unavailable</span>':"")}
      </div>
      <span class="price">${esc(i.p)}</span>
      <div class="acts">
        <button type="button" data-medit="${esc(i.id)}">Edit</button>
        <button type="button" data-mavail="${esc(i.id)}">${i.available?"Make unavailable":"Make available"}</button>
        ${i.custom
          ? `<button type="button" class="reject" data-mdel="${esc(i.id)}">Delete</button>`
          : `<button type="button" class="${i.hidden?"accept":"reject"}" data-mhide="${esc(i.id)}">${i.hidden?"Unhide":"Hide"}</button>`}
      </div>
    </div>`).join("")
    : `<p class="empty">No dishes match.</p>`;
  const byId = id => adminMenuItems().find(x=>x.id===id);
  $("#menuList").querySelectorAll("[data-medit]").forEach(b=>b.onclick=()=>openItemForm(byId(b.dataset.medit)));
  $("#menuList").querySelectorAll("[data-mavail]").forEach(b=>b.onclick=()=>toggleAvailable(byId(b.dataset.mavail)));
  $("#menuList").querySelectorAll("[data-mhide]").forEach(b=>b.onclick=()=>toggleHidden(byId(b.dataset.mhide)));
  $("#menuList").querySelectorAll("[data-mdel]").forEach(b=>b.onclick=()=>deleteCustom(byId(b.dataset.mdel)));
}
async function writeItem(item, fields){
  if (item.custom) await setDoc(doc(db,"customItems",item.docId), {...fields, updatedAt:serverTimestamp()}, {merge:true});
  else await setDoc(doc(db,"menuOverrides",item.id), {...fields, updatedAt:serverTimestamp()}, {merge:true});
}
async function toggleAvailable(item){
  try { await writeItem(item, {available: !item.available, hidden:false});
        toast(item.n + (item.available ? " is now unavailable on the website." : " is available again.")); }
  catch(e){ toast(permMsg(e)); }
}
async function toggleHidden(item){
  try { await writeItem(item, {hidden: !item.hidden});
        toast(item.n + (item.hidden ? " is back on the website." : " is hidden from the website.")); }
  catch(e){ toast(permMsg(e)); }
}
async function deleteCustom(item){
  if (!confirm("Delete '" + item.n + "' permanently?")) return;
  try { await deleteDoc(doc(db,"customItems",item.docId)); toast("Deleted " + item.n + "."); }
  catch(e){ toast(permMsg(e)); }
}
/* add / edit form */
let editing = null; // null = adding new
function fillImgSelect(current){
  const opts = [...new Set([current, ...IMAGE_OPTIONS].filter(Boolean))];
  $("#fImg").innerHTML = opts.map(o=>`<option${o===current?" selected":""}>${esc(o)}</option>`).join("");
  $("#menuImgPreview").src = current || "logo.png";
}
function openItemForm(item){
  editing = item || null;
  fillCatSelects();
  $("#itemModalTitle").textContent = item ? "Edit: " + item.n : "Add new item";
  $("#fName").value = item ? item.n : "";
  $("#fCat").value = item ? item.c : ($("#fCat").options[0]?.value || "");
  $("#fNewCat").value = "";
  $("#fPrice").value = item ? item.p : "";
  $("#fDesc").value = item ? item.d : "";
  $("#fAllergens").value = item ? item.a : "";
  $("#fImgUrl").value = "";
  fillImgSelect(item ? item.img : IMAGE_OPTIONS[0]);
  $("#fAvailable").checked = item ? item.available : true;
  $("#fRestore").hidden = !(item && !item.custom && item.edited);
  $("#fMsg").textContent = "";
  $("#itemModal").classList.add("open");
  $("#fName").focus();
}
$("#addItemBtn").onclick = () => openItemForm(null);
$("#fCancel").onclick = () => $("#itemModal").classList.remove("open");
$("#itemModal").addEventListener("click", e => { if (e.target.id==="itemModal") e.target.classList.remove("open"); });
$("#fImg").onchange = e => { $("#menuImgPreview").src = e.target.value; };
$("#fImgUrl").oninput = e => { if (e.target.value.trim()) $("#menuImgPreview").src = e.target.value.trim(); };
$("#fRestore").onclick = async () => {
  if (!editing || editing.custom) return;
  try { await deleteDoc(doc(db,"menuOverrides",editing.id));
        toast("Restored original: " + editing.n);
        $("#itemModal").classList.remove("open"); }
  catch(e){ $("#fMsg").textContent = permMsg(e); }
};
$("#itemForm").addEventListener("submit", async e => {
  e.preventDefault();
  const fields = {
    n: $("#fName").value.trim(),
    c: $("#fNewCat").value.trim() || $("#fCat").value,
    p: $("#fPrice").value.trim(),
    d: $("#fDesc").value.trim(),
    a: $("#fAllergens").value.trim(),
    img: $("#fImgUrl").value.trim() || $("#fImg").value,
    available: $("#fAvailable").checked,
    hidden: false
  };
  if (!fields.n || !fields.p){ $("#fMsg").textContent = "Name and price are required."; return; }
  if (!/£?\s*\d/.test(fields.p)){ $("#fMsg").textContent = "Price should look like £9.95 (or a range £9.95 – £15.95)."; return; }
  if (!fields.p.includes("£")) fields.p = "£" + fields.p;
  $("#fSave").disabled = true;
  try {
    if (editing) await writeItem(editing, fields);
    else await addDoc(collection(db,"customItems"), {...fields, createdAt:serverTimestamp()});
    toast("Saved: " + fields.n + " — live on the website now.");
    $("#itemModal").classList.remove("open");
  } catch(err){ $("#fMsg").textContent = permMsg(err); }
  $("#fSave").disabled = false;
});
$("#menuSearch").addEventListener("input", renderMenuAdmin);
$("#menuCatFilter").addEventListener("change", renderMenuAdmin);


/* ================= OFFERS & SETTINGS =================
   One Firestore doc: settings/site. The website merges it over the
   SITE_CONFIG defaults in menu-data.js on every load. */
let settingsState = mergeSettings(SITE_CONFIG, null);
let settingsLoaded = false;
const DAY_ORDER = [1,2,3,4,5,6,0]; // Mon..Sun for display; stored Sun=0
const DAY_LABELS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

async function loadSettingsAdmin(){
  try {
    const snap = await getDoc(doc(db, "settings", "site"));
    settingsState = mergeSettings(SITE_CONFIG, snap.exists() ? snap.data() : null);
    settingsLoaded = true;
    $("#settingsMsg").textContent = snap.exists()
      ? "These are the live website settings. Edit anything and press Save."
      : "Showing the original defaults — nothing saved yet. Edit and press Save to make them live.";
  } catch(e){
    $("#settingsMsg").textContent = "Could not load saved settings (" + e.message + ") — showing defaults. If this says permission denied, update the Firestore rules (settings collection) as shown in the README.";
  }
  fillSettingsForm();
}
function fillSettingsForm(){
  const c = settingsState;
  renderOffersAdmin();
  $("#setDiscEnabled").checked = !!c.discount.enabled;
  $("#setDiscCode").value = c.discount.code || "";
  $("#setDiscPercent").value = c.discount.percent ?? "";
  $("#setDiscLabel").value = c.discount.label || "";
  $("#setTypeDelivery").checked = c.orderTypes.delivery !== false;
  $("#setTypeCollection").checked = c.orderTypes.collection !== false;
  $("#setTypeDineIn").checked = c.orderTypes.dineIn !== false;
  $("#setPhone").value = c.phoneDisplay || "";
  $("#setEmail").value = c.email || "";
  $("#setMinOrder").value = c.minDeliveryOrder ?? "";
  $("#setFeeNR12").value = c.deliveryFees["NR12"] ?? "";
  $("#setAnnouncement").value = c.announcement || "";
  $("#hoursList").innerHTML = DAY_ORDER.map(d => `
    <div class="hours-row"><b>${DAY_LABELS[d]}</b>
      <input type="time" data-hours-open="${d}" value="${esc(c.hours[d][0])}" aria-label="${DAY_LABELS[d]} opening time">
      <input type="time" data-hours-close="${d}" value="${esc(c.hours[d][1])}" aria-label="${DAY_LABELS[d]} closing time">
    </div>`).join("");
}
function renderOffersAdmin(){
  const list = settingsState.offers;
  $("#offersList").innerHTML = list.length ? list.map((o,i) => `
    <div class="offer-row${o.enabled===false?" off":""}">
      <div class="offer-head">
        <label class="check" style="margin:0"><input type="checkbox" data-ofield="enabled" data-oi="${i}" ${o.enabled===false?"":"checked"}> Show on website</label>
        <span class="acts">
          <button type="button" data-oact="up" data-oi="${i}" ${i===0?"disabled":""} aria-label="Move offer up">↑</button>
          <button type="button" data-oact="down" data-oi="${i}" ${i===list.length-1?"disabled":""} aria-label="Move offer down">↓</button>
          <button type="button" class="reject" data-oact="del" data-oi="${i}">Delete</button>
        </span>
      </div>
      <div class="grid2">
        <div class="field"><label>Badge (small label)</label><input data-ofield="tag" data-oi="${i}" value="${esc(o.tag||"")}" placeholder="e.g. Every Wednesday"></div>
        <div class="field"><label>Title *</label><input data-ofield="title" data-oi="${i}" value="${esc(o.title||"")}" placeholder="e.g. Buy 1 Get 1 Free Pizza"></div>
      </div>
      <div class="field"><label>Text</label><textarea rows="2" data-ofield="text" data-oi="${i}" placeholder="Short description of the offer">${esc(o.text||"")}</textarea></div>
      <div class="field" style="margin-bottom:0"><label>Code to show on the card (optional)</label><input data-ofield="code" data-oi="${i}" value="${esc(o.code||"")}" style="text-transform:uppercase" placeholder="Leave blank for none"></div>
    </div>`).join("")
    : `<p class="sub" style="margin-bottom:12px">No offers — the offers section is hidden on the website. Add one below.</p>`;
}
$("#offersList").addEventListener("input", e => {
  const f = e.target.dataset.ofield; if (!f) return;
  const o = settingsState.offers[+e.target.dataset.oi]; if (!o) return;
  o[f] = f === "enabled" ? e.target.checked : e.target.value;
  if (f === "enabled") e.target.closest(".offer-row").classList.toggle("off", !e.target.checked);
});
$("#offersList").addEventListener("click", e => {
  const b = e.target.closest("[data-oact]"); if (!b) return;
  const i = +b.dataset.oi, list = settingsState.offers;
  if (b.dataset.oact === "del"){
    if (!confirm("Delete this offer? (It disappears from the website when you Save.)")) return;
    list.splice(i,1);
  } else {
    const j = b.dataset.oact === "up" ? i-1 : i+1;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
  }
  renderOffersAdmin();
});
$("#addOfferBtn").onclick = () => {
  settingsState.offers.push({ tag:"", title:"", text:"", code:"", enabled:true });
  renderOffersAdmin();
  const titles = document.querySelectorAll('[data-ofield="title"]');
  if (titles.length) titles[titles.length-1].focus();
};
$("#resetSettingsBtn").onclick = () => {
  if (!confirm("Fill the form with the original default offers and settings? Nothing changes on the website until you press Save.")) return;
  settingsState = mergeSettings(SITE_CONFIG, null);
  fillSettingsForm();
  toast("Defaults loaded — press Save to apply them.");
};
$("#saveSettingsBtn").onclick = async () => {
  const num = (id, label) => {
    const v = parseFloat($(id).value);
    if (!isFinite(v) || v < 0) throw new Error(label + " must be a number (0 or more).");
    return v;
  };
  try {
    const phone = $("#setPhone").value.trim();
    const email = $("#setEmail").value.trim();
    if (!phone) throw new Error("Phone number cannot be blank.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error("Please enter a valid email address.");
    const discEnabled = $("#setDiscEnabled").checked;
    const discCode = $("#setDiscCode").value.trim().toUpperCase();
    const discPercent = num("#setDiscPercent", "Discount percent");
    if (discPercent > 100) throw new Error("Discount percent cannot be more than 100.");
    if (discEnabled && !discCode) throw new Error("Enter a discount code, or switch the discount off.");
    const offers = settingsState.offers
      .map(o => ({ tag:(o.tag||"").trim(), title:(o.title||"").trim(), text:(o.text||"").trim(),
                   ...((o.code||"").trim() ? { code:(o.code||"").trim().toUpperCase() } : {}),
                   enabled: o.enabled !== false }))
      .filter(o => o.title);
    const hours = DAY_LABELS.map((_, d) => {
      const open = document.querySelector(`[data-hours-open="${d}"]`).value;
      const close = document.querySelector(`[data-hours-close="${d}"]`).value;
      if (!open || !close) throw new Error("Opening hours for " + DAY_LABELS[d] + " are incomplete.");
      if (close <= open) throw new Error(DAY_LABELS[d] + ": closing time must be after opening time.");
      return [open, close];
    });
    const orderTypes = {
      delivery: $("#setTypeDelivery").checked,
      collection: $("#setTypeCollection").checked,
      dineIn: $("#setTypeDineIn").checked
    };
    if (!orderTypes.delivery && !orderTypes.collection && !orderTypes.dineIn)
      throw new Error("At least one order type (delivery, collection or dine-in) must stay on.");
    const payload = {
      offers,
      orderTypes,
      discount: { enabled: discEnabled, code: discCode, percent: discPercent,
                  label: $("#setDiscLabel").value.trim() || (discPercent + "% off your first online order") },
      phoneDisplay: phone,
      email,
      minDeliveryOrder: num("#setMinOrder", "Minimum delivery order"),
      deliveryFees: { ...settingsState.deliveryFees, NR12: num("#setFeeNR12", "NR12 delivery fee") },
      announcement: $("#setAnnouncement").value.trim(),
      hours,
      updatedAt: serverTimestamp()
    };
    const btn = $("#saveSettingsBtn");
    btn.disabled = true; btn.textContent = "Saving…";
    try {
      await setDoc(doc(db, "settings", "site"), payload);
      settingsState = mergeSettings(SITE_CONFIG, payload);
      settingsLoaded = true;
      fillSettingsForm();
      $("#settingsMsg").textContent = "Saved — the live website now uses these settings.";
      toast("Offers & settings saved — live on the website now.");
    } finally {
      btn.disabled = false; btn.textContent = "Save offers & settings";
    }
  } catch(e){
    toast(/permission/i.test(e.message||"")
      ? "Permission denied — please update the Firestore rules (settings collection) as shown in the README, then try again."
      : e.message);
  }
};
</script>
</body>
</html>
