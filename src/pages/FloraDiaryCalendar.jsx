import { useState, useMemo } from "react";

/* ── 더미 데이터 ── */
const MY_PLANTS = [
  { id:0, emoji:"🌹", name:"장미 화분", nickname:"로지", addedAt:"2025-01-10", water:3, repot:90, fertilize:14, score:65 },
  { id:1, emoji:"🌿", name:"몬스테라", nickname:"몬이", addedAt:"2024-11-05", water:7, repot:180, fertilize:30, score:92 },
  { id:2, emoji:"🪴", name:"선인장", nickname:"까끌이", addedAt:"2024-08-20", water:14, repot:365, fertilize:60, score:88 },
];

const MISSIONS = [
  { id:"water", icon:"💧", label:"물주기 완료", pts:30, type:"daily" },
  { id:"diary", icon:"📸", label:"성장 사진 업로드", pts:20, type:"daily" },
  { id:"repot", icon:"🪴", label:"분갈이 완료", pts:100, type:"monthly" },
  { id:"fertilize", icon:"🧪", label:"비료 주기 완료", pts:50, type:"weekly" },
  { id:"sunlight", icon:"☀️", label:"햇빛 관리 완료", pts:20, type:"daily" },
  { id:"check", icon:"✅", label:"캘린더 할일 확인", pts:10, type:"daily" },
  { id:"quiz", icon:"🎯", label:"오늘 퀴즈 참여", pts:10, type:"daily" },
  { id:"birth", icon:"🌸", label:"오늘 탄생화 확인", pts:5, type:"daily" },
];

const DIARY_ENTRIES = [
  { id:1, plantId:0, date:"2025-03-07", memo:"드디어 새싹이 났어요! 너무 기쁘다 🌱", hasPhoto:true, emoji:"🌱" },
  { id:2, plantId:0, date:"2025-02-21", memo:"분갈이 완료. 뿌리가 많이 자랐어요. 새 화분이 더 잘 맞는 것 같아요.", hasPhoto:true, emoji:"🪴" },
  { id:3, plantId:0, date:"2025-02-05", memo:"잎에 노란 반점 발견. AI 진단 결과 과습이라고 해서 물주기 줄임.", hasPhoto:false, emoji:"🔍" },
  { id:4, plantId:1, date:"2025-03-06", memo:"새 잎이 또 나왔어요! 몬이가 너무 잘 자라고 있어요 💚", hasPhoto:true, emoji:"🌿" },
  { id:5, plantId:1, date:"2025-02-18", memo:"창가로 옮겼더니 훨씬 싱싱해졌어요.", hasPhoto:false, emoji:"☀️" },
];

const WEATHER = { icon:"⛅", temp:18, condition:"흐림", humidity:65, city:"서울", tip:"흐린 날엔 물주기를 하루 늦춰보세요 💧" };

const MONTHS_KR = ["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"];
const DAYS_KR = ["일","월","화","수","목","금","토"];
const today = new Date();

function buildCalendar(year, month) {
  const first = new Date(year, month, 1).getDay();
  const last = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < first; i++) days.push(null);
  for (let d = 1; d <= last; d++) days.push(d);
  return days;
}

const EVENT_DAYS = [3, 7, 9, 14, 18, 21, 25, 28];
const SCHEDULE = [
  { icon:"💧", label:"장미 물주기", date:`${today.getMonth()+1}/7`, color:"#3b82f6" },
  { icon:"🌱", label:"몬스테라 분갈이", date:`${today.getMonth()+1}/9`, color:"#10b981" },
  { icon:"🧪", label:"장미 비료주기", date:`${today.getMonth()+1}/14`, color:"#f59e0b" },
  { icon:"💧", label:"선인장 물주기", date:`${today.getMonth()+1}/18`, color:"#3b82f6" },
];

/* ── CSS ── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;600;700&family=Noto+Sans+KR:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --gd:#1e4d0f;--gm:#2d7a1a;--gl:#5aaa3a;--gp:#c8e8b0;--gmist:#edf8e4;
  --beige:#f8f4ee;--bd:#ede5d8;--brown:#7a5420;
  --td:#1a1a10;--tm:#44442a;--ts:#7a7a5a;--white:#ffffff;
  --r-md:14px;--r-lg:22px;--r-xl:32px;
  --sh-sm:0 2px 8px rgba(0,0,0,.06);--sh-md:0 6px 24px rgba(0,0,0,.09);
}
.dc{min-height:100vh;background:var(--beige);font-family:'Noto Sans KR',sans-serif;color:var(--td)}
.page-header{background:linear-gradient(150deg,var(--gmist) 0%,var(--beige) 60%);padding:56px 60px 0;border-bottom:1px solid var(--bd)}
.pg-tag{font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--gl);margin-bottom:8px}
.pg-title{font-family:'Noto Serif KR',serif;font-size:38px;font-weight:700;color:var(--gd);margin-bottom:8px;letter-spacing:-.02em}
.pg-desc{font-size:14px;color:var(--ts);line-height:1.7;margin-bottom:0}
.tab-bar{display:flex;background:var(--white);border-bottom:2px solid var(--bd);padding:0 60px}
.tab-btn{padding:14px 24px;border:none;background:none;font-family:'Noto Sans KR',sans-serif;font-size:14px;font-weight:500;cursor:pointer;color:var(--ts);border-bottom:2.5px solid transparent;margin-bottom:-2px;transition:all .18s;white-space:nowrap}
.tab-btn.on{color:var(--gd);border-bottom-color:var(--gd)}
.main-content{padding:36px 60px}
.two-col{display:grid;grid-template-columns:1fr 300px;gap:28px;align-items:start}
.three-col{display:grid;grid-template-columns:200px 1fr 280px;gap:24px;align-items:start}
/* 카드 */
.card{background:var(--white);border-radius:var(--r-lg);border:1px solid var(--bd);padding:22px;box-shadow:var(--sh-sm)}
.card-title{font-size:14px;font-weight:700;color:var(--gd);margin-bottom:14px;display:flex;align-items:center;gap:6px}
/* 식물 탭 */
.plant-tabs{display:flex;flex-direction:column;gap:6px}
.plant-tab{padding:11px 14px;border-radius:var(--r-md);border:1.5px solid var(--bd);background:var(--beige);cursor:pointer;transition:all .16s;display:flex;align-items:center;gap:10px}
.plant-tab:hover{border-color:var(--gl);background:var(--gmist)}
.plant-tab.on{border-color:var(--gm);background:var(--gmist);box-shadow:0 0 0 1px var(--gm)}
.plant-tab-emoji{font-size:24px}
.plant-tab-name{font-size:13px;font-weight:600;color:var(--gd)}
.plant-tab-nick{font-size:10px;color:var(--ts)}
/* 타임라인 */
.timeline{display:flex;flex-direction:column;gap:0}
.tl-entry{display:flex;gap:14px;padding-bottom:16px}
.tl-dot-wrap{display:flex;flex-direction:column;align-items:center}
.tl-dot{width:12px;height:12px;border-radius:50%;background:var(--gl);border:2px solid var(--white);box-shadow:0 0 0 2px var(--gl);margin-top:3px;flex-shrink:0}
.tl-line{width:2px;flex:1;background:var(--bd);min-height:32px}
.tl-body{flex:1}
.tl-date{font-size:11px;color:var(--ts);margin-bottom:5px}
.tl-photo{width:100%;height:110px;border-radius:var(--r-md);background:linear-gradient(135deg,var(--gmist),var(--beige));display:flex;align-items:center;justify-content:center;font-size:40px;margin-bottom:7px}
.tl-memo{font-size:13px;color:var(--tm);line-height:1.6}
.add-diary-btn{width:100%;padding:12px;border-radius:var(--r-md);border:2px dashed var(--gp);background:transparent;font-family:'Noto Sans KR',sans-serif;font-size:13px;color:var(--gm);cursor:pointer;margin-top:10px;transition:all .16s}
.add-diary-btn:hover{border-color:var(--gl);background:var(--gmist)}
/* 통계 */
.stat-row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--beige);font-size:12px}
.stat-label{color:var(--ts)}
.stat-val{font-weight:700;color:var(--gd)}
.prog-bar{height:7px;background:var(--beige);border-radius:4px;margin-top:3px;overflow:hidden}
.prog-fill{height:100%;border-radius:4px;background:linear-gradient(90deg,var(--gl),var(--gm))}
/* 점수 */
.score-circle{width:100px;height:100px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;border:5px solid var(--gp);margin:0 auto 14px}
.score-num{font-family:'Noto Serif KR',serif;font-size:32px;font-weight:700;color:var(--gd);line-height:1}
.score-grade{font-size:13px;font-weight:700;margin-top:2px}
/* 미션 */
.mission-list{display:flex;flex-direction:column;gap:8px}
.mission-row{display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--beige);border-radius:var(--r-md);border:1.5px solid var(--bd);cursor:pointer;transition:all .16s}
.mission-row:hover{border-color:var(--gl);background:var(--gmist)}
.mission-row.done{background:var(--gmist);border-color:var(--gp);opacity:.75}
.mission-icon{font-size:20px;flex-shrink:0}
.mission-label{flex:1;font-size:13px;font-weight:500}
.mission-pts{font-size:11px;font-weight:700;color:var(--gm);background:var(--gmist);border:1px solid var(--gp);border-radius:20px;padding:3px 9px;flex-shrink:0}
.mission-check{width:22px;height:22px;border-radius:50%;background:var(--white);border:1.5px solid var(--bd);display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;transition:all .16s}
.mission-row.done .mission-check{background:var(--gm);border-color:var(--gm);color:var(--white)}
.type-badge{font-size:9px;padding:2px 6px;border-radius:6px;font-weight:700;flex-shrink:0}
.type-daily{background:#e8f8e4;color:#1a6030}
.type-weekly{background:#fff3e0;color:#a06010}
.type-monthly{background:#ece8fd;color:#5028b0}
/* 캘린더 */
.cal-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
.cal-month{font-family:'Noto Serif KR',serif;font-size:18px;font-weight:700;color:var(--gd)}
.cal-nav{display:flex;gap:5px}
.cal-navbtn{width:30px;height:30px;border-radius:50%;border:1px solid var(--bd);background:var(--white);cursor:pointer;font-size:12px;color:var(--tm);transition:all .14s}
.cal-navbtn:hover{background:var(--gmist);border-color:var(--gl)}
.cal-days-hdr{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;margin-bottom:6px}
.cal-dlabel{font-size:11px;color:var(--ts);padding:4px 0}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}
.cal-day{aspect-ratio:1;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;cursor:pointer;position:relative;transition:all .13s;color:var(--td)}
.cal-day:hover{background:var(--gmist)}
.cal-day.today{background:var(--gd);color:var(--white);font-weight:700}
.cal-day.has-event::after{content:'';position:absolute;bottom:3px;width:4px;height:4px;border-radius:50%;background:var(--gl)}
.cal-day.today.has-event::after{background:var(--white)}
.cal-day.empty{pointer-events:none;color:var(--bd)}
/* 날씨 */
.weather-card{background:linear-gradient(135deg,#4080c0,#2060a0);border-radius:var(--r-lg);padding:18px;color:var(--white);margin-bottom:14px}
.weather-main{display:flex;align-items:center;justify-content:space-between}
.weather-temp{font-family:'Noto Serif KR',serif;font-size:36px;font-weight:700}
.weather-tip{background:rgba(255,255,255,.15);border-radius:10px;padding:10px 13px;margin-top:12px;font-size:12px;line-height:1.6;color:rgba(255,255,255,.9)}
/* 일정 */
.sched-row{display:flex;align-items:center;gap:10px;padding:9px 12px;background:var(--beige);border-radius:10px;margin-bottom:7px}
.sched-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.sched-label{font-size:13px;font-weight:500;flex:1}
.sched-date{font-size:11px;color:var(--ts)}
.complete-btn{padding:5px 10px;border-radius:8px;border:none;background:var(--gd);color:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:10px;font-weight:600;cursor:pointer;flex-shrink:0;transition:background .14s}
.complete-btn.done{background:var(--bd);color:var(--ts);cursor:default}
/* 포인트 바 */
.pts-bar-wrap{background:linear-gradient(135deg,var(--gd),#3a7020);border-radius:var(--r-lg);padding:18px 22px;margin-bottom:22px;color:var(--white)}
.pts-bar-top{display:flex;justify-content:space-between;margin-bottom:10px}
.pts-val{font-family:'Noto Serif KR',serif;font-size:26px;font-weight:700;color:#c8f0a0}
.pts-bar{height:8px;background:rgba(255,255,255,.18);border-radius:4px;overflow:hidden}
.pts-fill{height:100%;border-radius:4px;background:linear-gradient(90deg,#a0e060,#c8f0a0);transition:width .6s ease}
/* 토스트 */
.toast{position:fixed;bottom:28px;right:28px;background:var(--gd);color:var(--white);padding:13px 20px;border-radius:16px;font-size:13px;font-weight:600;z-index:999;box-shadow:0 8px 28px rgba(30,77,15,.35);animation:su .28s ease}
@keyframes su{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
/* 모달 */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:500;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px)}
.modal-box{background:var(--white);border-radius:var(--r-xl);padding:36px;max-width:480px;width:100%;max-height:88vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,.18)}
@media(max-width:1100px){.three-col{grid-template-columns:1fr 1fr}.three-col .plant-tabs{display:flex;flex-direction:row;overflow-x:auto}}
@media(max-width:760px){
  .page-header,.main-content{padding-left:20px;padding-right:20px}
  .tab-bar{padding:0 16px}
  .two-col,.three-col{grid-template-columns:1fr}
}
`;

export default function FloraDiaryCalendar() {
  const [tab, setTab] = useState("diary");
  const [selPlant, setSelPlant] = useState(0);
  const [missions, setMissions] = useState(new Set());
  const [points, setPoints] = useState(180);
  const [toast, setToast] = useState(null);
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [schedDone, setSchedDone] = useState(new Set());
  const [showAddDiary, setShowAddDiary] = useState(false);
  const [diaryMemo, setDiaryMemo] = useState("");
  const [waterLog, setWaterLog] = useState({ 0: new Date(Date.now() - 3 * 86400000), 1: new Date(Date.now() - 7 * 86400000), 2: new Date(Date.now() - 14 * 86400000) });

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2600); };

  const completeMission = (m) => {
    if (missions.has(m.id)) return;
    setMissions(prev => new Set([...prev, m.id]));
    setPoints(p => p + m.pts);
    showToast(`🎉 ${m.label} 완료! +${m.pts}P`);
  };

  const completeSchedule = (idx) => {
    if (schedDone.has(idx)) return;
    setSchedDone(prev => new Set([...prev, idx]));
    setPoints(p => p + 30);
    showToast("✅ 일정 완료! +30P");
  };

  const calDays = useMemo(() => buildCalendar(calYear, calMonth), [calYear, calMonth]);

  const plant = MY_PLANTS[selPlant];
  const plantDiaries = DIARY_ENTRIES.filter(e => e.plantId === selPlant);

  const diffDays = (a) => Math.floor((new Date() - a) / 86400000);
  const lastWater = waterLog[selPlant];
  const daysSince = lastWater ? diffDays(lastWater) : plant.water + 1;
  const daysLeft = plant.water - daysSince;
  const waterPct = Math.min(100, Math.round((daysSince / plant.water) * 100));
  const waterUrgent = daysLeft <= 0;
  const waterSoon = daysLeft === 1;

  const gradeInfo = (score) => {
    if (score >= 90) return { grade: "A", color: "#1a6030" };
    if (score >= 80) return { grade: "B+", color: "#2d7a1a" };
    if (score >= 70) return { grade: "B", color: "#d0a020" };
    return { grade: "C+", color: "#c05020" };
  };
  const gi = gradeInfo(plant.score);

  const couponThreshold = 500;
  const progressPct = Math.min(100, Math.round((points / couponThreshold) * 100));

  return (
    <div className="dc">
      <style>{css}</style>

      <div className="page-header">
        <div className="pg-tag">Growth & Calendar</div>
        <h1 className="pg-title">성장일기 & 캘린더</h1>
        <p className="pg-desc">식물 기록·미션·캘린더가 연동됩니다 — 미션을 완료하면 포인트가 쌓여요</p>
      </div>

      <div className="tab-bar">
        {[{ id: "diary", label: "📔 성장일기" }, { id: "calendar", label: "📅 캘린더" }, { id: "mission", label: "🎯 미션" }].map(t => (
          <button key={t.id} className={`tab-btn${tab === t.id ? " on" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>

      <div className="main-content">
        {/* ── 포인트 바 (항상 표시) ── */}
        <div className="pts-bar-wrap">
          <div className="pts-bar-top">
            <div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.55)", marginBottom: 3 }}>누적 포인트 (미션·일기·캘린더 연동)</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span className="pts-val">{points.toLocaleString()}P</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,.5)" }}>/ {couponThreshold}P (10% 쿠폰)</span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.5)", marginBottom: 3 }}>달성률</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#c8f0a0" }}>{progressPct}%</div>
            </div>
          </div>
          <div className="pts-bar"><div className="pts-fill" style={{ width: `${progressPct}%` }} /></div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,.4)", marginTop: 6 }}>300P→5%쿠폰 · 500P→10%쿠폰 · 1000P→20%쿠폰</div>
        </div>

        {/* ── 성장일기 탭 ── */}
        {tab === "diary" && (
          <div className="three-col">
            {/* 식물 선택 */}
            <div>
              <div className="plant-tabs">
                {MY_PLANTS.map((p, i) => (
                  <div key={p.id} className={`plant-tab${selPlant === i ? " on" : ""}`} onClick={() => setSelPlant(i)}>
                    <span className="plant-tab-emoji">{p.emoji}</span>
                    <div>
                      <div className="plant-tab-name">{p.name}</div>
                      <div className="plant-tab-nick">'{p.nickname}'</div>
                    </div>
                  </div>
                ))}
                <div className="plant-tab" style={{ borderStyle: "dashed", cursor: "pointer" }} onClick={() => showToast("🌱 새 식물을 등록해 보세요!")}>
                  <span style={{ fontSize: 22 }}>➕</span>
                  <span style={{ fontSize: 12, color: "var(--ts)" }}>식물 추가</span>
                </div>
              </div>
            </div>

            {/* 타임라인 */}
            <div className="card">
              <div className="card-title">
                <span>{plant.emoji}</span> {plant.name} <span style={{ fontSize: 11, color: "var(--ts)", fontWeight: 400 }}>'{plant.nickname}'</span>
              </div>
              <div className="timeline">
                {plantDiaries.map((e, i) => (
                  <div key={e.id} className="tl-entry">
                    <div className="tl-dot-wrap">
                      <div className="tl-dot" />
                      {i < plantDiaries.length - 1 && <div className="tl-line" />}
                    </div>
                    <div className="tl-body">
                      <div className="tl-date">{e.date}</div>
                      {e.hasPhoto && (
                        <div className="tl-photo">
                          <span style={{ fontSize: 48 }}>{e.emoji}</span>
                        </div>
                      )}
                      <div className="tl-memo">{e.memo}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="add-diary-btn" onClick={() => setShowAddDiary(true)}>
                📸 오늘 일기 추가하기 (+20P)
              </button>
            </div>

            {/* 우측 사이드 */}
            <div>
              {/* 건강 점수 */}
              <div className="card" style={{ marginBottom: 14, textAlign: "center" }}>
                <div className="card-title" style={{ justifyContent: "center" }}>🌡️ 건강 점수</div>
                <div className="score-circle">
                  <div className="score-num" style={{ color: gi.color }}>{plant.score}</div>
                  <div className="score-grade" style={{ color: gi.color }}>{gi.grade}</div>
                </div>
                {[
                  { l: "💧 수분", v: plant.score - 5, color: "#3b82f6" },
                  { l: "☀️ 햇빛", v: plant.score + 3, color: "#f59e0b" },
                  { l: "🌍 토양", v: plant.score - 8, color: "#10b981" },
                ].map(item => (
                  <div key={item.l} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                      <span style={{ color: "var(--ts)" }}>{item.l}</span>
                      <span style={{ fontWeight: 700, color: item.color }}>{Math.min(100, item.v)}점</span>
                    </div>
                    <div className="prog-bar"><div className="prog-fill" style={{ width: `${Math.min(100, item.v)}%`, background: item.color }} /></div>
                  </div>
                ))}
              </div>

              {/* 물주기 상태 */}
              <div className="card">
                <div className="card-title">💧 물주기 상태</div>
                <div style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
                    <span style={{ color: "var(--ts)" }}>마지막 물주기로부터</span>
                    <span style={{ fontWeight: 700, color: waterUrgent ? "#c03030" : waterSoon ? "#d08010" : "var(--gm)" }}>
                      {daysSince}일 경과
                    </span>
                  </div>
                  <div className="prog-bar">
                    <div className="prog-fill" style={{ width: `${waterPct}%`, background: waterUrgent ? "#e04040" : waterSoon ? "#f0a020" : undefined }} />
                  </div>
                  <div style={{ marginTop: 5, fontSize: 11, fontWeight: 600, color: waterUrgent ? "#c03030" : waterSoon ? "#d08010" : "var(--gm)" }}>
                    {waterUrgent ? "🚨 지금 물을 주세요!" : waterSoon ? "⚠️ 내일 물주기" : `✅ ${daysLeft}일 후 물주기`}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setWaterLog(prev => ({ ...prev, [selPlant]: new Date() }));
                    completeMission(MISSIONS[0]);
                    showToast(`💧 ${plant.name} 물주기 완료! +30P`);
                  }}
                  style={{ width: "100%", padding: "10px", borderRadius: "var(--r-md)", border: "none", background: waterUrgent ? "var(--gd)" : "var(--beige)", color: waterUrgent ? "#fff" : "var(--tm)", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer", marginTop: 8 }}
                >
                  {waterUrgent ? "💧 지금 물주기!" : "💧 오늘 물 줬어요 (+30P)"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── 캘린더 탭 ── */}
        {tab === "calendar" && (
          <div className="two-col">
            <div>
              <div className="card" style={{ marginBottom: 20 }}>
                <div className="cal-header">
                  <div className="cal-month">{calYear}년 {MONTHS_KR[calMonth]}</div>
                  <div className="cal-nav">
                    <button className="cal-navbtn" onClick={() => { if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); } else setCalMonth(m => m - 1); }}>‹</button>
                    <button className="cal-navbtn" onClick={() => { if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); } else setCalMonth(m => m + 1); }}>›</button>
                  </div>
                </div>
                <div className="cal-days-hdr">{DAYS_KR.map(d => <div key={d} className="cal-dlabel">{d}</div>)}</div>
                <div className="cal-grid">
                  {calDays.map((day, i) => {
                    const isToday = day === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
                    const hasEv = day && EVENT_DAYS.includes(day);
                    return (
                      <div key={i} className={`cal-day${isToday ? " today" : ""}${hasEv ? " has-event" : ""}${!day ? " empty" : ""}`}>
                        {day || ""}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 이번 달 일정 */}
              <div className="card">
                <div className="card-title">📋 이번 달 일정 (4개)</div>
                {SCHEDULE.map((s, i) => (
                  <div key={i} className="sched-row">
                    <div className="sched-dot" style={{ background: s.color }} />
                    <span style={{ fontSize: 16 }}>{s.icon}</span>
                    <span className="sched-label">{s.label}</span>
                    <span className="sched-date">{s.date}</span>
                    <button
                      className={`complete-btn${schedDone.has(i) ? " done" : ""}`}
                      onClick={() => completeSchedule(i)}
                    >
                      {schedDone.has(i) ? "완료✓" : "완료"}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 우측 */}
            <div>
              {/* 날씨 */}
              <div className="weather-card">
                <div className="weather-main">
                  <div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,.6)", marginBottom: 4 }}>📍 {WEATHER.city} · 현재 날씨</div>
                    <div className="weather-temp">{WEATHER.temp}°C</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,.7)", marginTop: 2 }}>{WEATHER.condition} · 습도 {WEATHER.humidity}%</div>
                  </div>
                  <div style={{ fontSize: 52 }}>{WEATHER.icon}</div>
                </div>
                <div className="weather-tip">💡 {WEATHER.tip}</div>
              </div>

              {/* AI 캘린더 미션 제안 */}
              <div className="card" style={{ marginBottom: 14 }}>
                <div className="card-title">🤖 AI 미션 제안</div>
                <div style={{ fontSize: 13, color: "var(--ts)", lineHeight: 1.7, marginBottom: 12 }}>
                  AI가 오늘의 날씨와 식물 상태를 분석해 미션을 제안해요.
                </div>
                {[
                  { icon: "💧", text: "흐린 날씨 — 물주기 1일 연기 추천", pts: 0 },
                  { icon: "☀️", text: "햇빛 부족 일수 3일 — 창가로 이동", pts: 20 },
                  { icon: "🌱", text: "장미 화분 45일 경과 — 분갈이 고려", pts: 100 },
                ].map((tip, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 0", borderBottom: i < 2 ? "1px solid var(--beige)" : "none" }}>
                    <span style={{ fontSize: 18 }}>{tip.icon}</span>
                    <span style={{ fontSize: 12, color: "var(--tm)", lineHeight: 1.6, flex: 1 }}>{tip.text}</span>
                    {tip.pts > 0 && <span style={{ fontSize: 10, color: "var(--gm)", fontWeight: 700, flexShrink: 0 }}>+{tip.pts}P</span>}
                  </div>
                ))}
              </div>

              {/* 출석 체크 */}
              <div className="card">
                <div className="card-title">📅 이번 달 출석</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
                  {Array.from({ length: 31 }, (_, i) => (
                    <div key={i} style={{ width: 22, height: 22, borderRadius: 5, background: i < today.getDate() ? "var(--gm)" : "var(--beige)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: i < today.getDate() ? "#fff" : "var(--ts)" }}>
                      {i < today.getDate() ? "✓" : i + 1}
                    </div>
                  ))}
                </div>
                <button
                  style={{ width: "100%", padding: "10px", borderRadius: "var(--r-md)", border: "none", background: "var(--gd)", color: "#fff", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
                  onClick={() => { completeMission(MISSIONS[5]); showToast("✅ 오늘 출석 완료! +10P"); }}
                >
                  ✅ 오늘 할일 확인 완료 (+10P)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── 미션 탭 ── */}
        {tab === "mission" && (
          <div className="two-col">
            <div>
              <div className="card">
                <div className="card-title">🎯 오늘의 미션</div>
                <div style={{ fontSize: 12, color: "var(--ts)", marginBottom: 16, lineHeight: 1.6 }}>
                  미션을 완료하면 포인트가 자동으로 쌓여요. 성장일기·캘린더와 연동됩니다.
                </div>
                <div className="mission-list">
                  {MISSIONS.map(m => (
                    <div key={m.id} className={`mission-row${missions.has(m.id) ? " done" : ""}`} onClick={() => completeMission(m)}>
                      <span className="mission-icon">{m.icon}</span>
                      <span className="mission-label">{m.label}</span>
                      <span className={`type-badge type-${m.type}`}>{m.type === "daily" ? "매일" : m.type === "weekly" ? "매주" : "매월"}</span>
                      <span className="mission-pts">+{m.pts}P</span>
                      <div className="mission-check">{missions.has(m.id) ? "✓" : ""}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              {/* 오늘 달성 요약 */}
              <div className="card" style={{ marginBottom: 14 }}>
                <div className="card-title">📊 오늘 달성 현황</div>
                <div style={{ textAlign: "center", padding: "16px 0" }}>
                  <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 40, fontWeight: 700, color: "var(--gd)" }}>
                    {missions.size}<span style={{ fontSize: 18, color: "var(--ts)", fontWeight: 400 }}>/{MISSIONS.length}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--ts)", marginTop: 4 }}>미션 완료</div>
                </div>
                <div className="prog-bar" style={{ height: 10, marginBottom: 6 }}>
                  <div className="prog-fill" style={{ width: `${Math.round((missions.size / MISSIONS.length) * 100)}%` }} />
                </div>
                <div style={{ fontSize: 11, color: "var(--ts)", textAlign: "right" }}>
                  오늘 획득 {[...missions].reduce((acc, id) => acc + (MISSIONS.find(m => m.id === id)?.pts || 0), 0)}P
                </div>
              </div>

              {/* 포인트 쿠폰 안내 */}
              <div style={{ background: "linear-gradient(135deg,#2d1a6a,#5028b0)", borderRadius: "var(--r-lg)", padding: "22px", color: "#fff" }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".12em", color: "rgba(255,255,255,.55)", marginBottom: 8 }}>POINT SYSTEM</div>
                <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 18, fontWeight: 700, marginBottom: 14 }}>포인트 쿠폰 혜택</div>
                {[
                  { pts: "300P", coupon: "5% 할인 쿠폰", prog: (points / 300) * 100 },
                  { pts: "500P", coupon: "10% 할인 쿠폰", prog: (points / 500) * 100 },
                  { pts: "1000P", coupon: "20% 할인 쿠폰", prog: (points / 1000) * 100 },
                ].map(c => (
                  <div key={c.pts} style={{ marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5, color: "rgba(255,255,255,.8)" }}>
                      <span>{c.pts} → {c.coupon}</span>
                      <span style={{ color: "#c8a8ff" }}>{Math.min(100, Math.round(c.prog))}%</span>
                    </div>
                    <div style={{ height: 5, background: "rgba(255,255,255,.15)", borderRadius: 3 }}>
                      <div style={{ height: "100%", borderRadius: 3, background: "linear-gradient(90deg,#a080ff,#c8a8ff)", width: `${Math.min(100, c.prog)}%` }} />
                    </div>
                  </div>
                ))}
                <div style={{ fontSize: 12, fontWeight: 700, color: "#c8f0a0", marginTop: 8 }}>
                  현재 {points.toLocaleString()}P 보유 중
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 일기 추가 모달 */}
      {showAddDiary && (
        <div className="modal-overlay" onClick={() => setShowAddDiary(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 20, fontWeight: 700, color: "var(--gd)", marginBottom: 20 }}>
              📸 오늘 일기 추가
            </div>
            <div style={{ background: "var(--beige)", borderRadius: "var(--r-md)", padding: 18, marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center", height: 140, cursor: "pointer", border: "2px dashed var(--gp)" }} onClick={() => showToast("📷 사진 업로드 기능이에요!")}>
              <div style={{ textAlign: "center", color: "var(--ts)" }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>📷</div>
                <div style={{ fontSize: 13 }}>사진을 드래그하거나 클릭해서 추가</div>
              </div>
            </div>
            <textarea
              value={diaryMemo}
              onChange={e => setDiaryMemo(e.target.value)}
              placeholder="오늘 식물은 어떤가요? 변화, 관리 내용을 기록해 보세요..."
              style={{ width: "100%", height: 100, padding: "12px 14px", borderRadius: "var(--r-md)", border: "1.5px solid var(--bd)", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 13, color: "var(--td)", resize: "none", outline: "none", background: "var(--beige)", marginBottom: 14 }}
            />
            <button
              onClick={() => {
                setShowAddDiary(false);
                completeMission(MISSIONS[1]);
                showToast("📸 일기가 저장됐어요! +20P");
                setDiaryMemo("");
              }}
              style={{ width: "100%", padding: "13px", borderRadius: "var(--r-md)", border: "none", background: "var(--gd)", color: "#fff", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
            >
              저장하기 (+20P)
            </button>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
