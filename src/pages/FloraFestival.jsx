import { useState } from "react";

const S = `
  .fest-wrap { min-height:100vh; background:#f8faf6; font-family:'Noto Sans KR',sans-serif; }
  .fest-header { background:#fff; border-bottom:1px solid #e8f0e4; padding:20px 24px; }
  .fest-title { font-size:20px; font-weight:700; color:#2d6a4f; margin-bottom:4px; }
  .fest-sub { font-size:13px; color:#888; }
  .fest-filter { display:flex; gap:8px; padding:16px 24px; background:#fff; border-bottom:1px solid #e8f0e4; overflow-x:auto; }
  .fest-ftab { padding:7px 16px; border-radius:20px; border:1.5px solid #cde8d8; background:#fff; color:#2d6a4f; font-size:13px; cursor:pointer; white-space:nowrap; }
  .fest-ftab.active { background:#2d6a4f; color:#fff; border-color:#2d6a4f; }
  .fest-body { max-width:900px; margin:0 auto; padding:20px 16px; }
  .fest-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:16px; }
  .fest-card { border-radius:18px; padding:22px; cursor:pointer; transition:transform .2s, box-shadow .2s; border:1px solid #e8f0e4; }
  .fest-card:hover { transform:translateY(-4px); box-shadow:0 8px 24px #0001; }
  .fest-emoji { font-size:40px; margin-bottom:12px; }
  .fest-name { font-size:16px; font-weight:700; color:#1a3c2a; margin-bottom:6px; }
  .fest-region { font-size:12px; color:#666; margin-bottom:8px; display:flex; align-items:center; gap:4px; }
  .fest-date { font-size:12px; color:#2d6a4f; font-weight:600; margin-bottom:8px; }
  .fest-desc { font-size:13px; color:#666; line-height:1.5; }
  .fest-badge { display:inline-block; font-size:11px; padding:3px 10px; border-radius:10px; margin-top:10px; font-weight:600; }
  .fest-badge.ongoing { background:#e8f5ee; color:#2d6a4f; }
  .fest-badge.upcoming { background:#fff3cd; color:#856404; }
  .fest-badge.ended { background:#f0f0f0; color:#999; }
  .fest-map-banner { background:linear-gradient(135deg,#2d6a4f,#52b788); border-radius:14px; padding:18px 22px; margin-bottom:20px; color:#fff; display:flex; align-items:center; gap:16px; }
  .fest-map-banner h4 { font-size:15px; font-weight:700; margin-bottom:4px; }
  .fest-map-banner p { font-size:12px; opacity:.85; }
  .gps-btn { background:#ffffff30; border:1.5px solid #fff; color:#fff; border-radius:20px; padding:8px 16px; font-size:13px; cursor:pointer; white-space:nowrap; }
  .fest-modal { position:fixed; inset:0; background:#0008; z-index:100; display:flex; align-items:center; justify-content:center; padding:16px; }
  .fest-modal-box { background:#fff; border-radius:20px; padding:28px; width:100%; max-width:480px; }
  .fest-modal-emoji { font-size:56px; text-align:center; margin-bottom:16px; }
  .fest-modal-name { font-size:22px; font-weight:700; color:#1a3c2a; text-align:center; margin-bottom:8px; }
  .fest-modal-info { display:flex; flex-direction:column; gap:10px; margin:16px 0; }
  .fest-modal-row { display:flex; align-items:center; gap:10px; font-size:14px; color:#555; }
  .fest-modal-label { font-weight:600; color:#2d6a4f; min-width:50px; }
  .fest-close { width:100%; background:#2d6a4f; color:#fff; border:none; border-radius:12px; padding:12px; font-size:15px; cursor:pointer; margin-top:8px; }
`;

const REGIONS = ["전체", "서울/경기", "충청", "전라", "경상", "강원/제주"];

const FESTIVALS = [
  { id: 1, emoji: "🌸", name: "진해 군항제", region: "경상", city: "경남 창원", start: "2026-03-28", end: "2026-04-06", desc: "국내 최대 벚꽃 축제. 해군 기지를 중심으로 수십만 그루의 벚꽃이 만개해요.", bg: "#fde8ef", status: "upcoming" },
  { id: 2, emoji: "🌷", name: "태안 튤립 축제", region: "충청", city: "충남 태안", start: "2026-04-12", end: "2026-05-05", desc: "100만 송이 튤립이 가득한 테마파크. 다양한 색상의 튤립이 장관을 이뤄요.", bg: "#fde8f8", status: "upcoming" },
  { id: 3, emoji: "🌺", name: "여의도 봄꽃 축제", region: "서울/경기", city: "서울 영등포", start: "2026-04-03", end: "2026-04-10", desc: "한강 여의도를 따라 펼쳐지는 봄꽃 축제. 벚꽃과 함께 한강 뷰를 즐겨요.", bg: "#fff0f3", status: "upcoming" },
  { id: 4, emoji: "🌼", name: "함평 나비 대축제", region: "전라", city: "전남 함평", start: "2026-04-25", end: "2026-05-05", desc: "나비와 꽃이 어우러지는 생태 축제. 다양한 꽃밭과 나비 전시가 함께해요.", bg: "#fffde8", status: "upcoming" },
  { id: 5, emoji: "🏵️", name: "고창 청보리밭 축제", region: "전라", city: "전북 고창", start: "2026-04-15", end: "2026-05-10", desc: "청보리밭 사이를 걷는 이색 체험. 넓은 보리밭과 청보리 요리를 즐겨요.", bg: "#e8f5ee", status: "upcoming" },
  { id: 6, emoji: "🌹", name: "울산 장미 축제", region: "경상", city: "울산광역시", start: "2026-05-20", end: "2026-06-01", desc: "태화강 둔치를 따라 펼쳐지는 장미 축제. 수천 송이 장미가 아름다워요.", bg: "#ffe8e8", status: "upcoming" },
];

function getStatus(start, end) {
  const now = new Date();
  const s = new Date(start);
  const e = new Date(end);
  if (now < s) return "upcoming";
  if (now > e) return "ended";
  return "ongoing";
}

function statusLabel(s) {
  if (s === "ongoing") return "진행중";
  if (s === "upcoming") return "예정";
  return "종료";
}

export default function FloraFestival() {
  const [region, setRegion] = useState("전체");
  const [selected, setSelected] = useState(null);

  const filtered = region === "전체" ? FESTIVALS : FESTIVALS.filter(f => f.region === region);

  return (
    <div className="fest-wrap">
      <style>{S}</style>
      <div className="fest-header">
        <div className="fest-title">🎪 지역 꽃 축제</div>
        <div className="fest-sub">전국 꽃 축제 일정을 한눈에 확인하세요</div>
      </div>
      <div className="fest-filter">
        {REGIONS.map(r => (
          <button key={r} className={`fest-ftab${region === r ? " active" : ""}`} onClick={() => setRegion(r)}>{r}</button>
        ))}
      </div>
      <div className="fest-body">
        <div className="fest-map-banner">
          <div style={{ fontSize: 36 }}>📍</div>
          <div style={{ flex: 1 }}>
            <h4>내 주변 축제 찾기</h4>
            <p>GPS 기반으로 가까운 꽃 축제를 추천해드려요</p>
          </div>
          <button className="gps-btn">📡 위치 허용</button>
        </div>
        <div className="fest-grid">
          {filtered.map(f => {
            const status = getStatus(f.start, f.end);
            return (
              <div key={f.id} className="fest-card" style={{ background: f.bg }} onClick={() => setSelected(f)}>
                <div className="fest-emoji">{f.emoji}</div>
                <div className="fest-name">{f.name}</div>
                <div className="fest-region">📍 {f.city}</div>
                <div className="fest-date">📅 {f.start} ~ {f.end}</div>
                <div className="fest-desc">{f.desc}</div>
                <span className={`fest-badge ${status}`}>{statusLabel(status)}</span>
              </div>
            );
          })}
        </div>
      </div>
      {selected && (
        <div className="fest-modal" onClick={e => e.target === e.currentTarget && setSelected(null)}>
          <div className="fest-modal-box">
            <div className="fest-modal-emoji">{selected.emoji}</div>
            <div className="fest-modal-name">{selected.name}</div>
            <div className="fest-modal-info">
              <div className="fest-modal-row"><span className="fest-modal-label">📍 위치</span>{selected.city}</div>
              <div className="fest-modal-row"><span className="fest-modal-label">📅 기간</span>{selected.start} ~ {selected.end}</div>
              <div className="fest-modal-row"><span className="fest-modal-label">📝 소개</span>{selected.desc}</div>
            </div>
            <button className="fest-close" onClick={() => setSelected(null)}>닫기</button>
          </div>
        </div>
      )}
    </div>
  );
}
