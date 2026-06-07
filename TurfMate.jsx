import { useState, useMemo } from "react";

const TURFS = [
  { id: 1, name: "Arena 11 Turf", sport: "Football", location: "Sector 14, Faridabad", price: 1200, rating: 4.8, reviews: 124, image: "🏟️", color: "#16a34a", accent: "#dcfce7", amenities: ["Floodlights", "Parking", "Cafeteria"], totalSlots: 14 },
  { id: 2, name: "NetPro Badminton", sport: "Badminton", location: "Sector 21, Faridabad", price: 400, rating: 4.6, reviews: 89, image: "🏸", color: "#2563eb", accent: "#dbeafe", amenities: ["AC Hall", "Parking", "Showers"], totalSlots: 14 },
  { id: 3, name: "Cricket Den", sport: "Cricket", location: "NIT, Faridabad", price: 1500, rating: 4.9, reviews: 201, image: "🏏", color: "#d97706", accent: "#fef3c7", amenities: ["Pitch Mat", "Floodlights", "Dressing Room"], totalSlots: 14 },
  { id: 4, name: "GoalZone FC", sport: "Football", location: "Ballabhgarh, Faridabad", price: 1000, rating: 4.5, reviews: 67, image: "⚽", color: "#16a34a", accent: "#dcfce7", amenities: ["Floodlights", "Canteen"], totalSlots: 14 },
  { id: 5, name: "Shuttle Court 5", sport: "Badminton", location: "Old Faridabad", price: 350, rating: 4.3, reviews: 44, image: "🏸", color: "#2563eb", accent: "#dbeafe", amenities: ["Natural Light", "Basic Parking"], totalSlots: 14 },
  { id: 6, name: "Stadium22 Cricket", sport: "Cricket", location: "Sector 22, Faridabad", price: 1800, rating: 4.7, reviews: 156, image: "🏏", color: "#d97706", accent: "#fef3c7", amenities: ["Turf Pitch", "Floodlights", "Cafeteria", "Showers"], totalSlots: 14 },
];

const HOURS = ["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"];

const INITIAL_BOOKINGS = {
  1: { "18:00": "reserved", "19:00": "reserved", "20:00": "mine" },
  2: { "07:00": "reserved", "08:00": "reserved" },
  3: { "06:00": "reserved", "16:00": "reserved", "17:00": "mine" },
  4: { "20:00": "reserved", "21:00": "reserved" },
  5: { "09:00": "reserved" },
  6: { "18:00": "reserved", "19:00": "reserved", "20:00": "reserved" },
};

const FILL_SPOTS = [
  { id: 1, turfId: 1, turfName: "Arena 11 Turf", sport: "Football", time: "7:00 PM", date: "Today", spotsNeeded: 2, totalPlayers: 10, currentPlayers: 8, postedBy: "Rahul S.", message: "Need 2 more for a friendly 10v10!", joined: false },
  { id: 2, turfId: 3, turfName: "Cricket Den", sport: "Cricket", time: "6:00 AM", date: "Tomorrow", spotsNeeded: 3, totalPlayers: 22, currentPlayers: 19, postedBy: "Vikram T.", message: "Weekend morning T20 practice session", joined: false },
  { id: 3, turfId: 2, turfName: "NetPro Badminton", sport: "Badminton", time: "8:00 PM", date: "Today", spotsNeeded: 1, totalPlayers: 4, currentPlayers: 3, postedBy: "Priya M.", message: "Mixed doubles - one more player needed!", joined: false },
  { id: 4, turfId: 4, turfName: "GoalZone FC", sport: "Football", time: "9:00 PM", date: "Today", spotsNeeded: 4, totalPlayers: 14, currentPlayers: 10, postedBy: "Aditya K.", message: "7-a-side tourney practice, need defenders!", joined: false },
];

const SPORT_ICONS = { Football: "⚽", Badminton: "🏸", Cricket: "🏏", All: "🏆" };
const SPORT_COLORS = { Football: "#16a34a", Badminton: "#2563eb", Cricket: "#d97706" };

function Badge({ children, color = "#6b7280", bg }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, color, background: bg || color + "18", border: `1px solid ${color}30`, letterSpacing: 0.2 }}>
      {children}
    </span>
  );
}

function StarRating({ rating }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
      <span style={{ color: "#f59e0b", fontSize: 13 }}>★</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: "#1a1a2e" }}>{rating}</span>
    </span>
  );
}

function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(10,10,20,0.7)", zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center", backdropFilter: "blur(4px)" }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: "20px 20px 0 0", width: "100%", maxWidth: 560, maxHeight: "92vh", overflowY: "auto", padding: "0 0 32px", boxShadow: "0 -8px 40px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 16px", borderBottom: "1px solid #f1f5f9", position: "sticky", top: 0, background: "#fff", zIndex: 1 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#0f172a", fontFamily: "'Bebas Neue', 'Impact', sans-serif", letterSpacing: 0.5 }}>{title}</h2>
          <button onClick={onClose} style={{ border: "none", background: "#f1f5f9", borderRadius: 20, width: 32, height: 32, cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}>×</button>
        </div>
        <div style={{ padding: "20px 24px 0" }}>{children}</div>
      </div>
    </div>
  );
}

function SlotBooking({ turf, bookings, onBook, onClose }) {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [numPlayers, setNumPlayers] = useState(1);
  const [paymentGenerated, setPaymentGenerated] = useState(false);
  const [step, setStep] = useState("slots");
  const turfBookings = bookings[turf.id] || {};

  const handleSlotClick = (hour) => {
    const status = turfBookings[hour];
    if (status === "reserved") return;
    setSelectedSlot(hour === selectedSlot ? null : hour);
    setPaymentGenerated(false);
    setStep("slots");
  };

  const handleBook = () => {
    if (!selectedSlot) return;
    setStep("split");
  };

  const handleConfirm = () => {
    onBook(turf.id, selectedSlot);
    setPaymentGenerated(true);
    setStep("done");
  };

  const costPerHead = Math.ceil(turf.price / numPlayers);
  const mockPayLink = `turfmate.app/pay/${turf.id}/${selectedSlot?.replace(":", "")}/${numPlayers}`;

  if (step === "done") {
    return (
      <div style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ fontSize: 60, marginBottom: 12 }}>🎉</div>
        <h3 style={{ color: "#16a34a", fontSize: 22, fontWeight: 800, margin: "0 0 8px", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 1 }}>SLOT LOCKED!</h3>
        <p style={{ color: "#64748b", margin: "0 0 20px", fontSize: 14 }}>{turf.name} • {selectedSlot} – {HOURS[HOURS.indexOf(selectedSlot)+1] || "24:00"}</p>
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "16px", marginBottom: 20 }}>
          <p style={{ margin: "0 0 4px", fontSize: 13, color: "#15803d", fontWeight: 600 }}>Split Bill: ₹{costPerHead}/person × {numPlayers} players</p>
          <p style={{ margin: 0, fontSize: 12, color: "#16a34a" }}>Total: ₹{turf.price}</p>
        </div>
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: "14px", textAlign: "left" }}>
          <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 700, color: "#1d4ed8" }}>🔗 PAYMENT REQUEST LINK</p>
          <p style={{ margin: 0, fontSize: 11, color: "#3b82f6", wordBreak: "break-all", fontFamily: "monospace" }}>{mockPayLink}</p>
          <button style={{ marginTop: 10, width: "100%", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, padding: "10px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
            onClick={() => navigator.clipboard?.writeText(mockPayLink)}>
            📋 Copy & Share with Team
          </button>
        </div>
        <button onClick={onClose} style={{ marginTop: 16, width: "100%", background: "#0f172a", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Done</button>
      </div>
    );
  }

  if (step === "split") {
    return (
      <div>
        <div style={{ background: "#f8fafc", borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{turf.name}</p>
          <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>{selectedSlot} – {HOURS[HOURS.indexOf(selectedSlot)+1] || "24:00"} • ₹{turf.price} total</p>
        </div>
        <label style={{ display: "block", marginBottom: 8, fontSize: 14, fontWeight: 700, color: "#0f172a" }}>👥 How many players are splitting?</label>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <button onClick={() => setNumPlayers(Math.max(1, numPlayers - 1))} style={{ width: 44, height: 44, borderRadius: 12, border: "2px solid #e2e8f0", background: "#f8fafc", fontSize: 20, cursor: "pointer", fontWeight: 700 }}>−</button>
          <span style={{ fontSize: 28, fontWeight: 900, color: "#0f172a", minWidth: 40, textAlign: "center" }}>{numPlayers}</span>
          <button onClick={() => setNumPlayers(Math.min(30, numPlayers + 1))} style={{ width: 44, height: 44, borderRadius: 12, border: "2px solid #e2e8f0", background: "#f8fafc", fontSize: 20, cursor: "pointer", fontWeight: 700, color: "#16a34a" }}>+</button>
          <span style={{ fontSize: 13, color: "#64748b" }}>players</span>
        </div>
        <div style={{ background: "linear-gradient(135deg, #0f172a, #1e3a5f)", borderRadius: 16, padding: "20px", color: "#fff", marginBottom: 20, textAlign: "center" }}>
          <p style={{ margin: "0 0 4px", fontSize: 13, opacity: 0.7 }}>Each player pays</p>
          <p style={{ margin: "0 0 4px", fontSize: 40, fontWeight: 900, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2 }}>₹{costPerHead}</p>
          <p style={{ margin: 0, fontSize: 12, opacity: 0.6 }}>({numPlayers} × ₹{costPerHead} = ₹{turf.price} total)</p>
        </div>
        <button onClick={handleConfirm} style={{ width: "100%", background: "#16a34a", color: "#fff", border: "none", borderRadius: 12, padding: "16px", fontSize: 16, fontWeight: 800, cursor: "pointer", letterSpacing: 0.5 }}>
          ✅ Confirm & Generate Payment Link
        </button>
        <button onClick={() => setStep("slots")} style={{ marginTop: 10, width: "100%", background: "transparent", color: "#64748b", border: "1px solid #e2e8f0", borderRadius: 12, padding: "12px", fontSize: 14, cursor: "pointer" }}>← Back to Slots</button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {[{ label: "Available", color: "#16a34a", bg: "#f0fdf4" }, { label: "Reserved", color: "#94a3b8", bg: "#f1f5f9" }, { label: "My Booking", color: "#2563eb", bg: "#eff6ff" }].map(s => (
          <span key={s.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#64748b" }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: s.bg, border: `2px solid ${s.color}` }}></span>
            {s.label}
          </span>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 20 }}>
        {HOURS.slice(0, -1).map((hour, i) => {
          const status = turfBookings[hour];
          const isSelected = selectedSlot === hour;
          const isReserved = status === "reserved";
          const isMine = status === "mine";
          return (
            <button key={hour} onClick={() => handleSlotClick(hour)}
              style={{
                padding: "10px 6px", borderRadius: 10, border: isSelected ? "2px solid #16a34a" : isMine ? "2px solid #2563eb" : isReserved ? "1px solid #e2e8f0" : "1px solid #e2e8f0",
                background: isSelected ? "#f0fdf4" : isMine ? "#eff6ff" : isReserved ? "#f8fafc" : "#fff",
                cursor: isReserved ? "not-allowed" : "pointer",
                textAlign: "center", transition: "all 0.15s",
                opacity: isReserved ? 0.5 : 1,
              }}>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: isSelected ? "#16a34a" : isMine ? "#2563eb" : isReserved ? "#94a3b8" : "#0f172a" }}>{hour}</p>
              <p style={{ margin: "2px 0 0", fontSize: 10, color: isSelected ? "#16a34a" : isMine ? "#3b82f6" : isReserved ? "#cbd5e1" : "#94a3b8" }}>
                {isMine ? "YOUR SLOT" : isReserved ? "RESERVED" : isSelected ? "SELECTED" : "FREE"}
              </p>
            </button>
          );
        })}
      </div>
      {selectedSlot && (
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: "14px 16px", marginBottom: 16 }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#15803d" }}>
            ✓ {selectedSlot} – {HOURS[HOURS.indexOf(selectedSlot)+1] || "24:00"} • ₹{turf.price}
          </p>
        </div>
      )}
      <button onClick={handleBook} disabled={!selectedSlot}
        style={{ width: "100%", background: selectedSlot ? "#0f172a" : "#e2e8f0", color: selectedSlot ? "#fff" : "#94a3b8", border: "none", borderRadius: 12, padding: "16px", fontSize: 16, fontWeight: 800, cursor: selectedSlot ? "pointer" : "not-allowed", letterSpacing: 0.5, transition: "all 0.2s" }}>
        {selectedSlot ? `Book ${selectedSlot} & Split Bill →` : "Select a Time Slot"}
      </button>
    </div>
  );
}

function TurfCard({ turf, onBook }) {
  return (
    <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", border: "1px solid #f1f5f9", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)"; }}>
      <div style={{ background: `linear-gradient(135deg, ${turf.color}15, ${turf.color}30)`, padding: "20px 20px 16px", position: "relative", borderBottom: `3px solid ${turf.color}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ fontSize: 40 }}>{turf.image}</div>
          <Badge color={turf.color}>{turf.sport}</Badge>
        </div>
        <h3 style={{ margin: "10px 0 2px", fontSize: 17, fontWeight: 900, color: "#0f172a", fontFamily: "'Bebas Neue', 'Impact', sans-serif", letterSpacing: 0.5 }}>{turf.name}</h3>
        <p style={{ margin: 0, fontSize: 12, color: "#64748b", display: "flex", alignItems: "center", gap: 4 }}>📍 {turf.location}</p>
      </div>
      <div style={{ padding: "14px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <span style={{ fontSize: 22, fontWeight: 900, color: "#0f172a", fontFamily: "'Bebas Neue', sans-serif" }}>₹{turf.price}</span>
            <span style={{ fontSize: 12, color: "#94a3b8" }}>/hour</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <StarRating rating={turf.rating} />
            <span style={{ fontSize: 11, color: "#94a3b8" }}>({turf.reviews})</span>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
          {turf.amenities.map(a => (
            <span key={a} style={{ fontSize: 11, color: "#64748b", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 6, padding: "3px 8px" }}>{a}</span>
          ))}
        </div>
        <button onClick={() => onBook(turf)}
          style={{ width: "100%", background: turf.color, color: "#fff", border: "none", borderRadius: 12, padding: "12px", fontSize: 14, fontWeight: 800, cursor: "pointer", letterSpacing: 0.3 }}>
          Book a Slot →
        </button>
      </div>
    </div>
  );
}

function FillSpotCard({ spot, onJoin, onPost }) {
  const sportColor = SPORT_COLORS[spot.sport];
  const spotsLeft = spot.spotsNeeded - (spot.joined ? 1 : 0);
  const percentage = ((spot.currentPlayers + (spot.joined ? 1 : 0)) / spot.totalPlayers) * 100;
  return (
    <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${sportColor}25`, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
      <div style={{ background: `linear-gradient(90deg, ${sportColor}12, ${sportColor}05)`, padding: "14px 16px 12px", borderBottom: `2px solid ${sportColor}30` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 22 }}>{SPORT_ICONS[spot.sport]}</span>
            <div>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: "#0f172a" }}>{spot.turfName}</p>
              <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>Posted by {spot.postedBy}</p>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ background: sportColor, color: "#fff", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 700 }}>{spot.date}</div>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "#64748b" }}>{spot.time}</p>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: "#475569", fontStyle: "italic" }}>"{spot.message}"</p>
      </div>
      <div style={{ padding: "14px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: "#64748b" }}>Players joined</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{spot.currentPlayers + (spot.joined ? 1 : 0)}/{spot.totalPlayers}</span>
        </div>
        <div style={{ background: "#f1f5f9", borderRadius: 20, height: 8, marginBottom: 12, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${percentage}%`, background: `linear-gradient(90deg, ${sportColor}, ${sportColor}cc)`, borderRadius: 20, transition: "width 0.4s ease" }} />
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ flex: 1, background: `${sportColor}10`, border: `1px solid ${sportColor}25`, borderRadius: 10, padding: "8px 12px", textAlign: "center" }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: sportColor }}>{spot.joined ? 0 : spotsLeft}</span>
            <span style={{ fontSize: 11, color: "#94a3b8", display: "block" }}>spots left</span>
          </div>
          <button onClick={() => onJoin(spot.id)} disabled={spot.joined}
            style={{ flex: 2, background: spot.joined ? "#f0fdf4" : sportColor, color: spot.joined ? "#16a34a" : "#fff", border: spot.joined ? "2px solid #bbf7d0" : "none", borderRadius: 10, padding: "10px", fontSize: 14, fontWeight: 800, cursor: spot.joined ? "default" : "pointer", transition: "all 0.2s" }}>
            {spot.joined ? "✓ You're In!" : "Join Game →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function PostSpotModal({ open, onClose, onPost }) {
  const [form, setForm] = useState({ sport: "Football", turfName: "", time: "", date: "Today", spotsNeeded: 2, totalPlayers: 10, message: "" });
  const handlePost = () => {
    if (!form.turfName || !form.time) return;
    onPost(form);
    onClose();
  };
  return (
    <Modal open={open} onClose={onClose} title="📢 Post a Fill-a-Spot">
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {[
          { label: "Sport", type: "select", key: "sport", options: ["Football", "Cricket", "Badminton"] },
          { label: "Turf Name", type: "text", key: "turfName", placeholder: "e.g. Arena 11 Turf" },
          { label: "Time", type: "text", key: "time", placeholder: "e.g. 7:00 PM" },
          { label: "Your message", type: "text", key: "message", placeholder: "e.g. Need attackers for 7-a-side!" },
        ].map(f => (
          <div key={f.key}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>{f.label}</label>
            {f.type === "select" ? (
              <select value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", background: "#f8fafc" }}>
                {f.options.map(o => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", background: "#f8fafc", boxSizing: "border-box" }} />
            )}
          </div>
        ))}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[{ label: "Spots Needed", key: "spotsNeeded" }, { label: "Total Players", key: "totalPlayers" }].map(f => (
            <div key={f.key}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>{f.label}</label>
              <input type="number" value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: parseInt(e.target.value) || 1 }))}
                style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none", background: "#f8fafc", boxSizing: "border-box" }} />
            </div>
          ))}
        </div>
        <button onClick={handlePost}
          style={{ width: "100%", background: "#0f172a", color: "#fff", border: "none", borderRadius: 12, padding: "15px", fontSize: 15, fontWeight: 800, cursor: "pointer", marginTop: 4 }}>
          📢 Post to Board
        </button>
      </div>
    </Modal>
  );
}

export default function TurfMate() {
  const [role, setRole] = useState(null);
  const [activeTab, setActiveTab] = useState("discover");
  const [sportFilter, setSportFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState(2000);
  const [timeFilter, setTimeFilter] = useState("All");
  const [selectedTurf, setSelectedTurf] = useState(null);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [fillSpots, setFillSpots] = useState(FILL_SPOTS);
  const [showPostModal, setShowPostModal] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [managerTab, setManagerTab] = useState("slots");

  const filteredTurfs = useMemo(() => TURFS.filter(t => {
    if (sportFilter !== "All" && t.sport !== sportFilter) return false;
    if (t.price > priceFilter) return false;
    return true;
  }), [sportFilter, priceFilter]);

  const handleBook = (turfId, slot) => {
    setBookings(prev => ({ ...prev, [turfId]: { ...(prev[turfId] || {}), [slot]: "mine" } }));
  };

  const handleJoin = (spotId) => {
    setFillSpots(prev => prev.map(s => s.id === spotId ? { ...s, joined: true, currentPlayers: s.currentPlayers + 1 } : s));
  };

  const handlePost = (form) => {
    const newSpot = { id: Date.now(), turfId: 99, ...form, currentPlayers: form.totalPlayers - form.spotsNeeded, joined: false, postedBy: "You" };
    setFillSpots(prev => [newSpot, ...prev]);
  };

  const myBookings = useMemo(() => {
    const result = [];
    Object.entries(bookings).forEach(([turfId, slots]) => {
      const turf = TURFS.find(t => t.id === parseInt(turfId));
      Object.entries(slots).forEach(([slot, status]) => {
        if (status === "mine") result.push({ turf, slot });
      });
    });
    return result;
  }, [bookings]);

  if (!role) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>⚽</div>
          <h1 style={{ fontSize: "clamp(42px, 10vw, 72px)", fontWeight: 900, color: "#fff", margin: "0 0 8px", fontFamily: "'Bebas Neue', 'Impact', sans-serif", letterSpacing: 3, lineHeight: 1 }}>TURF<span style={{ color: "#22c55e" }}>MATE</span></h1>
          <p style={{ color: "#94a3b8", fontSize: 16, margin: "0 0 4px" }}>Book Smarter. Play Together.</p>
          <p style={{ color: "#475569", fontSize: 13 }}>Faridabad's #1 Hyperlocal Sports Booking App</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 320 }}>
          <p style={{ color: "#64748b", textAlign: "center", fontSize: 14, margin: "0 0 4px" }}>I am a...</p>
          {[
            { label: "Player", icon: "🏃", desc: "Book turfs, join games, split bills", color: "#22c55e" },
            { label: "Turf Manager", icon: "🏟️", desc: "Manage your venue & bookings", color: "#3b82f6" },
          ].map(r => (
            <button key={r.label} onClick={() => setRole(r.label)}
              style={{ background: "rgba(255,255,255,0.05)", border: `2px solid ${r.color}40`, borderRadius: 16, padding: "18px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, transition: "all 0.2s", textAlign: "left" }}
              onMouseEnter={e => { e.currentTarget.style.background = `${r.color}15`; e.currentTarget.style.borderColor = r.color; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = `${r.color}40`; }}>
              <span style={{ fontSize: 32 }}>{r.icon}</span>
              <div>
                <p style={{ margin: 0, fontSize: 16, fontWeight: 800, color: "#fff", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 1 }}>{r.label.toUpperCase()}</p>
                <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>{r.desc}</p>
              </div>
              <span style={{ marginLeft: "auto", color: r.color, fontSize: 20 }}>→</span>
            </button>
          ))}
        </div>
        <p style={{ color: "#334155", fontSize: 12, marginTop: 40 }}>🏏 Cricket • ⚽ Football • 🏸 Badminton</p>
      </div>
    );
  }

  if (role === "Turf Manager") {
    const allBookedSlots = Object.entries(bookings).flatMap(([turfId, slots]) =>
      Object.entries(slots).map(([slot, status]) => ({
        turf: TURFS.find(t => t.id === parseInt(turfId)), slot, status
      }))
    );
    const revenue = allBookedSlots.reduce((sum, b) => sum + (b.turf?.price || 0), 0);
    return (
      <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
        <div style={{ background: "linear-gradient(135deg, #0f172a, #1e3a5f)", padding: "20px 20px 60px", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <p style={{ margin: 0, fontSize: 12, color: "#94a3b8" }}>Turf Manager Dashboard</p>
              <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: "#fff", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 1 }}>TURFMATE PRO</h1>
            </div>
            <button onClick={() => setRole(null)} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#94a3b8", borderRadius: 10, padding: "8px 14px", cursor: "pointer", fontSize: 13 }}>← Exit</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {[{ label: "Total Revenue", value: `₹${revenue.toLocaleString()}`, icon: "💰" }, { label: "Bookings Today", value: allBookedSlots.length, icon: "📅" }, { label: "Active Turfs", value: TURFS.length, icon: "🏟️" }].map(s => (
              <div key={s.label} style={{ background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: "14px 12px", textAlign: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
                <p style={{ margin: "0 0 4px", fontSize: 20 }}>{s.icon}</p>
                <p style={{ margin: 0, fontSize: 20, fontWeight: 900, color: "#fff", fontFamily: "'Bebas Neue', sans-serif" }}>{s.value}</p>
                <p style={{ margin: 0, fontSize: 10, color: "#64748b" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ margin: "-36px 16px 0", background: "#fff", borderRadius: 20, padding: "20px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
            {["slots", "turfs"].map(t => (
              <button key={t} onClick={() => setManagerTab(t)}
                style={{ flex: 1, padding: "10px", borderRadius: 10, border: "none", background: managerTab === t ? "#0f172a" : "#f1f5f9", color: managerTab === t ? "#fff" : "#64748b", fontWeight: 700, fontSize: 13, cursor: "pointer", textTransform: "capitalize" }}>
                {t === "slots" ? "📅 Slot Overview" : "🏟️ My Venues"}
              </button>
            ))}
          </div>
          {managerTab === "slots" ? (
            <div>
              <h3 style={{ margin: "0 0 14px", fontSize: 15, fontWeight: 800, color: "#0f172a" }}>All Bookings</h3>
              {allBookedSlots.length === 0 ? <p style={{ color: "#94a3b8", textAlign: "center" }}>No bookings yet</p> : allBookedSlots.map((b, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 24 }}>{b.turf?.image}</span>
                    <div>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{b.turf?.name}</p>
                      <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>{b.slot} – {HOURS[HOURS.indexOf(b.slot)+1] || "24:00"}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: "#16a34a" }}>₹{b.turf?.price}</p>
                    <Badge color={b.status === "mine" ? "#2563eb" : "#64748b"}>{b.status === "mine" ? "Confirmed" : "Reserved"}</Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {TURFS.map(t => (
                <div key={t.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px", background: "#f8fafc", borderRadius: 12, border: `1px solid ${t.color}20` }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 28 }}>{t.image}</span>
                    <div>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: "#0f172a" }}>{t.name}</p>
                      <p style={{ margin: 0, fontSize: 11, color: "#94a3b8" }}>{t.location}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: t.color }}>₹{t.price}/hr</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end" }}>
                      <StarRating rating={t.rating} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', system-ui, sans-serif", maxWidth: 560, margin: "0 auto", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap" rel="stylesheet" />
      <div style={{ background: "linear-gradient(135deg, #0f172a, #1e3a5f)", padding: "16px 20px 20px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 28 }}>⚽</span>
            <div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 900, color: "#fff", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2, lineHeight: 1 }}>TURF<span style={{ color: "#22c55e" }}>MATE</span></h1>
              <p style={{ margin: 0, fontSize: 11, color: "#64748b" }}>📍 Faridabad</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: 20, padding: "4px 10px", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 6, height: 6, background: "#22c55e", borderRadius: "50%", display: "inline-block" }}></span>
              <span style={{ fontSize: 12, color: "#22c55e", fontWeight: 600 }}>Player</span>
            </div>
            <button onClick={() => setRole(null)} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 18 }}>⚙</button>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 0 80px" }}>
        {activeTab === "discover" && (
          <div>
            <div style={{ padding: "16px 16px 8px" }}>
              <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, scrollbarWidth: "none" }}>
                {["All", "Football", "Cricket", "Badminton"].map(s => (
                  <button key={s} onClick={() => setSportFilter(s)}
                    style={{ flexShrink: 0, padding: "8px 16px", borderRadius: 20, border: sportFilter === s ? "none" : "1.5px solid #e2e8f0", background: sportFilter === s ? "#0f172a" : "#fff", color: sportFilter === s ? "#fff" : "#64748b", fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6 }}>
                    {SPORT_ICONS[s]} {s}
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8, padding: "10px 14px", background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: 13, color: "#64748b", whiteSpace: "nowrap" }}>Max ₹{priceFilter}</span>
                <input type="range" min={300} max={2000} step={100} value={priceFilter} onChange={e => setPriceFilter(Number(e.target.value))} style={{ flex: 1, accentColor: "#22c55e" }} />
              </div>
            </div>
            <div style={{ padding: "0 16px", marginBottom: 6 }}>
              <p style={{ fontSize: 13, color: "#94a3b8", margin: 0 }}>{filteredTurfs.length} turfs available</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, padding: "4px 16px" }}>
              {filteredTurfs.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px 20px" }}>
                  <p style={{ fontSize: 40 }}>🔍</p>
                  <p style={{ color: "#94a3b8" }}>No turfs match your filters</p>
                </div>
              ) : filteredTurfs.map(t => <TurfCard key={t.id} turf={t} onBook={setSelectedTurf} />)}
            </div>
          </div>
        )}

        {activeTab === "fill" && (
          <div style={{ padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: "#0f172a", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 1 }}>FILL A SPOT 📢</h2>
                <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>Teams looking for players</p>
              </div>
              <button onClick={() => setShowPostModal(true)}
                style={{ background: "#0f172a", color: "#fff", border: "none", borderRadius: 12, padding: "10px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                + Post
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {fillSpots.map(spot => <FillSpotCard key={spot.id} spot={spot} onJoin={handleJoin} />)}
            </div>
          </div>
        )}

        {activeTab === "my" && (
          <div style={{ padding: "16px" }}>
            <h2 style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 900, color: "#0f172a", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 1 }}>MY BOOKINGS</h2>
            {myBookings.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: 20 }}>
                <p style={{ fontSize: 48 }}>📅</p>
                <p style={{ color: "#94a3b8", fontSize: 15 }}>No bookings yet</p>
                <button onClick={() => setActiveTab("discover")} style={{ background: "#0f172a", color: "#fff", border: "none", borderRadius: 12, padding: "12px 24px", fontSize: 14, fontWeight: 700, cursor: "pointer", marginTop: 8 }}>Discover Turfs →</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {myBookings.map((b, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                    <div style={{ background: `linear-gradient(90deg, ${SPORT_COLORS[b.turf.sport]}15, transparent)`, padding: "14px 16px", borderBottom: `2px solid ${SPORT_COLORS[b.turf.sport]}30`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <span style={{ fontSize: 28 }}>{b.turf.image}</span>
                        <div>
                          <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: "#0f172a" }}>{b.turf.name}</p>
                          <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>📍 {b.turf.location}</p>
                        </div>
                      </div>
                      <Badge color="#16a34a">Confirmed ✓</Badge>
                    </div>
                    <div style={{ padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <p style={{ margin: "0 0 2px", fontSize: 16, fontWeight: 800, color: "#0f172a" }}>{b.slot} – {HOURS[HOURS.indexOf(b.slot)+1] || "24:00"}</p>
                        <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>{b.turf.sport} • 1 hour</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ margin: 0, fontSize: 20, fontWeight: 900, color: "#16a34a", fontFamily: "'Bebas Neue', sans-serif" }}>₹{b.turf.price}</p>
                        <p style={{ margin: 0, fontSize: 11, color: "#94a3b8" }}>Total paid</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 560, background: "#fff", borderTop: "1px solid #f1f5f9", display: "flex", zIndex: 200, boxShadow: "0 -4px 20px rgba(0,0,0,0.08)" }}>
        {[
          { id: "discover", icon: "🔍", label: "Discover" },
          { id: "fill", icon: "📢", label: "Fill a Spot" },
          { id: "my", icon: "📅", label: "My Bookings" },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            style={{ flex: 1, padding: "12px 8px 10px", border: "none", background: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, borderTop: activeTab === tab.id ? "2.5px solid #22c55e" : "2.5px solid transparent", transition: "all 0.15s" }}>
            <span style={{ fontSize: 20 }}>{tab.icon}</span>
            <span style={{ fontSize: 11, fontWeight: activeTab === tab.id ? 800 : 500, color: activeTab === tab.id ? "#0f172a" : "#94a3b8" }}>{tab.label}</span>
          </button>
        ))}
      </div>

      <Modal open={!!selectedTurf} onClose={() => setSelectedTurf(null)} title={selectedTurf ? `${selectedTurf.image} ${selectedTurf.name}` : ""}>
        {selectedTurf && (
          <SlotBooking turf={selectedTurf} bookings={bookings} onBook={handleBook} onClose={() => setSelectedTurf(null)} />
        )}
      </Modal>

      <PostSpotModal open={showPostModal} onClose={() => setShowPostModal(false)} onPost={handlePost} />
    </div>
  );
}
