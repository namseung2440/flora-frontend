import { useState } from "react";

const S = `
  .my-wrap { min-height:100vh; background:#f8faf6; font-family:'Noto Sans KR',sans-serif; }
  .my-header { background:linear-gradient(135deg,#2d6a4f,#52b788); padding:28px 24px 60px; color:#fff; }
  .my-profile { display:flex; align-items:center; gap:16px; }
  .my-avatar { width:64px; height:64px; border-radius:50%; background:#ffffff30; display:flex; align-items:center; justify-content:center; font-size:32px; border:3px solid #fff; }
  .my-name { font-size:20px; font-weight:700; }
  .my-email { font-size:13px; opacity:.8; margin-top:2px; }
  .my-grade-tag { display:inline-block; margin-top:8px; background:#ffffff30; border-radius:12px; padding:4px 12px; font-size:12px; font-weight:600; }
  .my-body { max-width:600px; margin:-32px auto 0; padding:0 16px 32px; position:relative; }
  .my-card { background:#fff; border-radius:18px; padding:20px; margin-bottom:14px; border:1px solid #e8f0e4; }
  .my-card-title { font-size:14px; font-weight:700; color:#2d6a4f; margin-bottom:14px; display:flex; align-items:center; gap:6px; }
  .my-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }
  .my-stat { text-align:center; background:#f8faf6; border-radius:12px; padding:14px 8px; }
  .my-stat-val { font-size:22px; font-weight:700; color:#2d6a4f; }
  .my-stat-label { font-size:11px; color:#888; margin-top:4px; }
  .badge-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; }
  .badge-item { text-align:center; }
  .badge-icon { width:52px; height:52px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:24px; margin:0 auto 6px; }
  .badge-icon.earned { background:#e8f5ee; }
  .badge-icon.locked { background:#f0f0f0; filter:grayscale(1); opacity:.5; }
  .badge-name { font-size:11px; color:#555; }
  .streak-row { display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; }
  .streak-val { font-size:36px; font-weight:700; color:#2d6a4f; }
  .streak-label { font-size:13px; color:#888; }
  .calendar-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:4px; }
  .cal-day { width:100%; aspect-ratio:1; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:10px; }
  .cal-day.done { background:#2d6a4f; color:#fff; }
  .cal-day.today { background:#52b788; color:#fff; font-weight:700; }
  .cal-day.empty { background:#f0f0f0; }
  .points-row { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
  .points-val { font-size:28px; font-weight:700; color:#2d6a4f; }
  .coupon-list { display:flex; flex-direction:column; gap:8px; margin-top:8px; }
  .coupon-item { background:#f0faf4; border:1.5px dashed #52b788; border-radius:10px; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; }
  .coupon-name { font-size:14px; font-weight:600; color:#2d6a4f; }
  .coupon-exp { font-size:11px; color:#888; }
  .card-item { display:flex; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid #f0f0f0; font-size:14px; color:#333; }
  .card-item:last-child { border-bottom:none; }
  .card-arrow { color:#ccc; }
  .namecard { background:linear-gradient(135deg,#2d6a4f,#52b788); border-radius:18px; padding:22px; color:#fff; }
  .namecard-title { font-size:13px; opacity:.8; margin-bottom:4px; }
  .namecard-name { font-size:20px; font-weight:700; margin-bottom:12px; }
  .namecard-stats { display:flex; gap:16px; }
  .namecard-stat { text-align:center; }
  .namecard-stat-val { font-size:18px; font-weight:700; }
  .namecard-stat-label { font-size:11px; opacity:.8; }
  .terms-list { display:flex; flex-direction:column; gap:6px; }
  .terms-row { display:flex; align-items:center; justify-content:space-between; padding:8px 0; border-bottom:1px solid #f5f5f5; }
  .terms-name { font-size:13px; color:#333; }
  .terms-date { font-size:11px; color:#888; }
`;

const BADGES = [
  { icon: "🌱", name: "첫 식물", earned: true },
  { icon: "💧", name: "물주기 7일", earned: true },
  { icon: "📸", name: "첫 일기", earned: true },
  { icon: "🏆", name: "퀴즈 마스터", earned: false },
  { icon: "🌸", name: "봄의 정원사", earned: false },
  { icon: "⭐", name: "리뷰어", earned: false },
  { icon: "🤝", name: "나눔 천사", earned: false },
  { icon: "🔥", name: "30일 스트릭", earned: false },
];

const DAYS = Array.from({ length: 28 }, (_, i) => ({
  day: i + 1,
  done: [1,2,3,5,6,8,9,10,12,14,15,16,18,19,21,22].includes(i + 1),
  today: i + 1 === 22,
}));

export default function FloraMypage() {
  const [tab, setTab] = useState("home");

  return (
    <div className="my-wrap">
      <style>{S}</style>
      <div className="my-header">
        <div className="my-profile">
          <div className="my-avatar">🌿</div>
          <div>
            <div className="my-name">남승현</div>
            <div className="my-email">tmdgh@flora.com</div>
            <div className="my-grade-tag">🌸 꽃봉오리 등급</div>
          </div>
        </div>
      </div>
      <div className="my-body">

        {/* 통계 */}
        <div className="my-card">
          <div className="my-card-title">📊 나의 활동</div>
          <div className="my-stats">
            <div className="my-stat"><div className="my-stat-val">14</div><div className="my-stat-label">연속 출석</div></div>
            <div className="my-stat"><div className="my-stat-val">450P</div><div className="my-stat-label">보유 포인트</div></div>
            <div className="my-stat"><div className="my-stat-val">3</div><div className="my-stat-label">내 식물</div></div>
          </div>
        </div>

        {/* 출석 캘린더 */}
        <div className="my-card">
          <div className="my-card-title">📅 이번달 출석</div>
          <div className="streak-row">
            <div><div className="streak-val">🔥 14일</div><div className="streak-label">연속 출석 중</div></div>
          </div>
          <div className="calendar-grid">
            {DAYS.map(d => (
              <div key={d.day} className={`cal-day ${d.today ? "today" : d.done ? "done" : "empty"}`}>{d.day}</div>
            ))}
          </div>
        </div>

        {/* 뱃지 */}
        <div className="my-card">
          <div className="my-card-title">🏅 뱃지</div>
          <div className="badge-grid">
            {BADGES.map((b, i) => (
              <div key={i} className="badge-item">
                <div className={`badge-icon ${b.earned ? "earned" : "locked"}`}>{b.icon}</div>
                <div className="badge-name">{b.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 식물 명함 */}
        <div className="my-card">
          <div className="my-card-title">🪴 식물 명함</div>
          <div className="namecard">
            <div className="namecard-title">Flora 식물 명함</div>
            <div className="namecard-name">남승현의 정원 🌿</div>
            <div className="namecard-stats">
              <div className="namecard-stat"><div className="namecard-stat-val">3</div><div className="namecard-stat-label">키우는 식물</div></div>
              <div className="namecard-stat"><div className="namecard-stat-val">14</div><div className="namecard-stat-label">연속 출석</div></div>
              <div className="namecard-stat"><div className="namecard-stat-val">450P</div><div className="namecard-stat-label">포인트</div></div>
              <div className="namecard-stat"><div className="namecard-stat-val">꽃봉오리</div><div className="namecard-stat-label">등급</div></div>
            </div>
          </div>
        </div>

        {/* 포인트/쿠폰 */}
        <div className="my-card">
          <div className="my-card-title">💰 포인트 & 쿠폰</div>
          <div className="points-row">
            <div><div className="points-val">450P</div><div style={{ fontSize: 12, color: "#888" }}>500P 달성 시 10% 쿠폰 지급</div></div>
          </div>
          <div style={{ background: "#f0f0f0", borderRadius: 8, height: 8, marginBottom: 16 }}>
            <div style={{ background: "#2d6a4f", borderRadius: 8, height: 8, width: "45%" }} />
          </div>
          <div className="coupon-list">
            <div className="coupon-item">
              <div><div className="coupon-name">🎫 5% 할인 쿠폰</div><div className="coupon-exp">~2026.04.30</div></div>
              <div style={{ fontSize: 12, color: "#2d6a4f", fontWeight: 600 }}>사용가능</div>
            </div>
          </div>
        </div>

        {/* 약관 */}
        <div className="my-card">
          <div className="my-card-title">📋 동의한 약관</div>
          <div className="terms-list">
            {[
              { name: "서비스 이용약관 (필수)", date: "2026.03.01 동의" },
              { name: "개인정보 처리방침 (필수)", date: "2026.03.01 동의" },
              { name: "마케팅 정보 수신 (선택)", date: "2026.03.01 동의" },
              { name: "AI 진단 서비스 약관 (선택)", date: "미동의" },
            ].map((t, i) => (
              <div key={i} className="terms-row">
                <div className="terms-name">{t.name}</div>
                <div className="terms-date">{t.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 설정 */}
        <div className="my-card">
          <div className="my-card-title">⚙️ 설정</div>
          {["프로필 수정", "알림 설정", "로그아웃"].map((item, i) => (
            <div key={i} className="card-item">
              <span>{item}</span>
              <span className="card-arrow">›</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
