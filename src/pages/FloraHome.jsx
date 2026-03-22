import { useState, useEffect, useMemo } from "react";

/* ─────────────────────────────────────────────
   더미 데이터
───────────────────────────────────────────── */
const BIRTH_FLOWERS = [
  { month: 1, day_range: [1, 31], name: "눈꽃", latin: "Ornithogalum", meaning: "순수함과 희망", emoji: "❄️", color: "#e8f4fd", accent: "#4a9ebe", season: "겨울" },
  { month: 2, day_range: [1, 28], name: "매화", latin: "Prunus mume", meaning: "고결한 마음", emoji: "🌸", color: "#fde8f0", accent: "#d45a8a", season: "봄" },
  { month: 3, day_range: [1, 31], name: "벚꽃", latin: "Prunus serrulata", meaning: "순결한 아름다움", emoji: "🌸", color: "#fce8f3", accent: "#e05fa0", season: "봄" },
  { month: 4, day_range: [1, 30], name: "튤립", latin: "Tulipa gesneriana", meaning: "사랑의 고백", emoji: "🌷", color: "#fde8f8", accent: "#c060b0", season: "봄" },
  { month: 5, day_range: [1, 31], name: "장미", latin: "Rosa", meaning: "사랑", emoji: "🌹", color: "#ffe8e8", accent: "#d04040", season: "봄" },
  { month: 6, day_range: [1, 30], name: "수국", latin: "Hydrangea", meaning: "진심", emoji: "💠", color: "#e8eafd", accent: "#5060d0", season: "여름" },
  { month: 7, day_range: [1, 31], name: "연꽃", latin: "Nelumbo nucifera", meaning: "순결", emoji: "🪷", color: "#e8f5e0", accent: "#40a040", season: "여름" },
  { month: 8, day_range: [1, 31], name: "해바라기", latin: "Helianthus annuus", meaning: "당신만 바라봐요", emoji: "🌻", color: "#fff8e0", accent: "#d0a020", season: "여름" },
  { month: 9, day_range: [1, 30], name: "코스모스", latin: "Cosmos bipinnatus", meaning: "순정", emoji: "🌸", color: "#fdeafd", accent: "#b050c0", season: "가을" },
  { month: 10, day_range: [1, 31], name: "국화", latin: "Chrysanthemum", meaning: "진실된 마음", emoji: "🌼", color: "#fffbe0", accent: "#c08820", season: "가을" },
  { month: 11, day_range: [1, 30], name: "동백꽃", latin: "Camellia japonica", meaning: "겸손한 미덕", emoji: "🌺", color: "#ffe8ea", accent: "#c03040", season: "가을" },
  { month: 12, day_range: [1, 31], name: "포인세티아", latin: "Euphorbia pulcherrima", meaning: "축복", emoji: "⭐", color: "#ffe8e8", accent: "#c02020", season: "겨울" },
];

const QUIZZES = [
  { id: 1, question: "벚꽃의 꽃말은 무엇인가요?", options: ["사랑의 고백", "순결한 아름다움", "진실된 마음", "당신만 바라봐요"], answer: 1, explanation: "벚꽃의 꽃말은 '순결한 아름다움'이에요. 짧지만 찬란한 개화가 삶의 덧없는 아름다움을 상징합니다.", day_offset: 0 },
  { id: 2, question: "공기정화 식물 중 밤에도 산소를 방출하는 것은?", options: ["장미", "튤립", "산세베리아", "국화"], answer: 2, explanation: "산세베리아는 밤에도 산소를 방출하는 CAM식물이에요. 침실에 두기 최적의 식물입니다!", day_offset: 1 },
  { id: 3, question: "반려동물에게 독성이 없는 식물은?", options: ["튤립", "국화", "알로에", "클로버"], answer: 3, explanation: "클로버는 반려동물에게 안전한 식물이에요. 행운의 상징이기도 하죠!", day_offset: 2 },
  { id: 4, question: "해바라기가 태양을 향해 움직이는 현상은?", options: ["주광성", "굴일성", "굴중성", "굴수성"], answer: 1, explanation: "해바라기의 줄기가 태양 방향으로 굽어 자라는 현상을 '굴일성'이라 해요.", day_offset: 3 },
  { id: 5, question: "라벤더의 원산지는?", options: ["동아시아", "북유럽", "지중해", "남미"], answer: 2, explanation: "라벤더는 지중해 연안이 원산지예요. 프로방스 라벤더 밭이 세계적으로 유명하죠!", day_offset: 4 },
  { id: 6, question: "식물의 광합성에 필요하지 않은 것은?", options: ["햇빛", "물", "이산화탄소", "질소"], answer: 3, explanation: "광합성에는 햇빛, 물, 이산화탄소가 필요해요. 질소는 토양 영양소로 성장에 필요하지만 광합성 직접 재료는 아닙니다.", day_offset: 5 },
  { id: 7, question: "꽃이 피는 식물을 부르는 말은?", options: ["양치식물", "피자식물", "선태식물", "나자식물"], answer: 1, explanation: "'피자식물(被子植物)'은 꽃을 피우고 씨앗을 열매 안에 품는 식물을 통칭해요.", day_offset: 6 },
];

const NOTICES = [
  { id: 1, tag: "서비스", title: "플로라 앱 정식 출시 안내", date: "2025.03.08" },
  { id: 2, tag: "마켓", title: "농가 직거래 마켓 오픈 안내", date: "2025.03.05" },
  { id: 3, tag: "이벤트", title: "봄맞이 식물 사진 공모전 개최", date: "2025.02.15" },
  { id: 4, tag: "점검", title: "3월 10일 새벽 서버 점검 안내", date: "2025.03.05" },
  { id: 5, tag: "커뮤니티", title: "커뮤니티 이용 규칙 업데이트 안내", date: "2025.02.20" },
];

/* ─────────────────────────────────────────────
   유틸리티
───────────────────────────────────────────── */
const today = new Date();
const todayFlower = BIRTH_FLOWERS[today.getMonth()];
const todayQuiz = QUIZZES[today.getDate() % QUIZZES.length];
const dateStr = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;

const tagColors = {
  서비스: { bg: "#e8f0fd", text: "#2952c8" },
  마켓: { bg: "#e8f8e8", text: "#1a6b1a" },
  이벤트: { bg: "#fde8f8", text: "#9a2090" },
  점검: { bg: "#fff0e0", text: "#b05020" },
  커뮤니티: { bg: "#f0e8fd", text: "#5828b0" },
  공지: { bg: "#f0f0f0", text: "#404040" },
};

/* ─────────────────────────────────────────────
   스타일 문자열
───────────────────────────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;600;700&family=Noto+Sans+KR:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --green-dark: #1e4d0f;
  --green-mid: #2d7a1a;
  --green-light: #5aaa3a;
  --green-pale: #c8e8b0;
  --green-mist: #edf8e4;
  --beige: #f8f4ee;
  --beige-dark: #ede5d8;
  --brown: #7a5420;
  --text-dark: #1a1a10;
  --text-mid: #44442a;
  --text-soft: #7a7a5a;
  --white: #ffffff;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;
  --radius-xl: 32px;
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.06);
  --shadow-md: 0 6px 24px rgba(0,0,0,0.09);
  --shadow-lg: 0 16px 48px rgba(0,0,0,0.12);
}

.flora-home {
  min-height: 100vh;
  background: var(--beige);
  font-family: 'Noto Sans KR', sans-serif;
  color: var(--text-dark);
}

/* NAV */
.nav {
  position: sticky; top: 0; z-index: 200;
  background: rgba(248,244,238,0.96);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--beige-dark);
  padding: 0 40px;
  height: 60px;
  display: flex; align-items: center; justify-content: space-between;
}
.nav-logo {
  font-family: 'Noto Serif KR', serif;
  font-size: 20px; font-weight: 700;
  color: var(--green-dark);
  cursor: pointer; letter-spacing: -0.02em;
}
.nav-logo span { color: var(--green-light); }
.nav-links { display: flex; gap: 2px; }
.nav-btn {
  padding: 6px 14px; border-radius: 20px;
  border: none; background: transparent;
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 13px; color: var(--text-mid);
  cursor: pointer; transition: all 0.18s;
}
.nav-btn:hover, .nav-btn.active {
  background: var(--green-mist); color: var(--green-dark);
}
.nav-right { display: flex; gap: 8px; align-items: center; }
.btn-login {
  padding: 7px 18px; border-radius: 20px;
  border: 1.5px solid var(--green-mid);
  background: transparent;
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 13px; color: var(--green-mid);
  cursor: pointer; transition: all 0.18s;
}
.btn-login:hover { background: var(--green-mid); color: var(--white); }

/* HERO */
.hero {
  position: relative; overflow: hidden;
  min-height: 88vh;
  display: flex; align-items: center;
  padding: 80px 60px;
  background: linear-gradient(150deg, #e8f5da 0%, var(--beige) 50%, #fde8f0 100%);
}
.hero-text { flex: 1; max-width: 560px; }
.hero-badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--green-mist);
  border: 1px solid var(--green-pale);
  color: var(--green-dark);
  font-size: 11px; font-weight: 600;
  letter-spacing: 0.1em; text-transform: uppercase;
  padding: 6px 14px; border-radius: 20px;
  margin-bottom: 24px;
}
.hero-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 52px; font-weight: 700;
  color: var(--green-dark);
  line-height: 1.22; margin-bottom: 20px;
  letter-spacing: -0.02em;
}
.hero-title em { color: var(--green-light); font-style: normal; }
.hero-sub {
  font-size: 16px; color: var(--text-mid);
  line-height: 1.8; margin-bottom: 36px;
}
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.btn-primary {
  padding: 14px 28px; border-radius: 28px;
  border: none; background: var(--green-dark);
  color: var(--white);
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all 0.22s;
  box-shadow: 0 4px 18px rgba(30,77,15,0.28);
  letter-spacing: 0.01em;
}
.btn-primary:hover { background: var(--green-mid); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(30,77,15,0.32); }
.btn-outline {
  padding: 14px 28px; border-radius: 28px;
  border: 1.5px solid var(--green-pale);
  background: var(--white);
  color: var(--green-dark);
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 14px; cursor: pointer; transition: all 0.22s;
}
.btn-outline:hover { border-color: var(--green-light); background: var(--green-mist); }

.hero-decor {
  position: absolute; right: -40px; top: 50%;
  transform: translateY(-50%);
  font-size: 340px; opacity: 0.045;
  pointer-events: none; user-select: none;
  line-height: 1;
}
.hero-stats {
  display: flex; gap: 32px; margin-top: 44px;
  padding-top: 36px;
  border-top: 1px solid var(--beige-dark);
}
.hero-stat-num {
  font-family: 'Noto Serif KR', serif;
  font-size: 28px; font-weight: 700; color: var(--green-dark);
}
.hero-stat-label { font-size: 12px; color: var(--text-soft); margin-top: 3px; }

/* SECTION */
.section { padding: 72px 60px; }
.section-tag {
  font-size: 10px; font-weight: 700;
  letter-spacing: 0.18em; text-transform: uppercase;
  color: var(--green-light); margin-bottom: 8px;
}
.section-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 32px; font-weight: 700;
  color: var(--green-dark); margin-bottom: 8px;
  letter-spacing: -0.02em;
}
.section-desc { font-size: 14px; color: var(--text-soft); line-height: 1.7; }
.section-header { margin-bottom: 40px; }

/* BIRTH FLOWER SECTION */
.birthflower-card {
  background: var(--white);
  border-radius: var(--radius-xl);
  border: 1px solid var(--beige-dark);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  display: grid; grid-template-columns: 1fr 1fr;
}
.bf-left {
  padding: 52px 48px;
  display: flex; flex-direction: column; justify-content: center;
}
.bf-date-badge {
  display: inline-block;
  font-size: 11px; font-weight: 600;
  letter-spacing: 0.12em; color: var(--text-soft);
  margin-bottom: 20px;
  text-transform: uppercase;
}
.bf-name {
  font-family: 'Noto Serif KR', serif;
  font-size: 44px; font-weight: 700;
  color: var(--green-dark); margin-bottom: 8px;
  letter-spacing: -0.02em;
}
.bf-latin { font-size: 14px; color: var(--text-soft); font-style: italic; margin-bottom: 20px; }
.bf-meaning {
  font-family: 'Noto Serif KR', serif;
  font-size: 22px; color: var(--text-mid);
  line-height: 1.5; margin-bottom: 32px;
}
.bf-meaning::before { content: '"'; color: var(--green-light); font-size: 28px; line-height: 0; vertical-align: -6px; margin-right: 4px; }
.bf-meaning::after { content: '"'; color: var(--green-light); font-size: 28px; line-height: 0; vertical-align: -6px; margin-left: 4px; }
.bf-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.bf-action-btn {
  padding: 10px 20px; border-radius: 20px;
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 13px; font-weight: 500;
  cursor: pointer; transition: all 0.18s;
  display: flex; align-items: center; gap: 6px;
}
.bf-action-share {
  border: 1.5px solid var(--beige-dark);
  background: var(--white); color: var(--text-mid);
}
.bf-action-share:hover { border-color: var(--green-light); background: var(--green-mist); color: var(--green-dark); }
.bf-action-delivery {
  border: none; background: var(--green-dark); color: var(--white);
  box-shadow: 0 4px 14px rgba(30,77,15,0.22);
}
.bf-action-delivery:hover { background: var(--green-mid); transform: translateY(-1px); }
.bf-action-sub {
  border: 1.5px solid var(--green-pale);
  background: var(--green-mist); color: var(--green-dark);
}
.bf-action-sub:hover { border-color: var(--green-light); }

.bf-right {
  position: relative; display: flex;
  align-items: center; justify-content: center;
  min-height: 360px;
}
.bf-emoji-bg {
  font-size: 220px; line-height: 1;
  opacity: 0.15; position: absolute;
  pointer-events: none;
}
.bf-emoji-main {
  font-size: 130px; position: relative; z-index: 1;
  filter: drop-shadow(0 12px 32px rgba(0,0,0,0.12));
  animation: floatAnim 4s ease-in-out infinite;
}
@keyframes floatAnim {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}
.bf-season-chip {
  position: absolute; top: 24px; right: 24px;
  background: rgba(255,255,255,0.88);
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 20px; padding: 6px 14px;
  font-size: 11px; font-weight: 600;
  backdrop-filter: blur(8px);
}
.bf-month-nav {
  display: flex; gap: 6px; margin-top: 28px;
  flex-wrap: wrap;
}
.bf-month-btn {
  width: 32px; height: 32px; border-radius: 50%;
  border: 1.5px solid var(--beige-dark);
  background: var(--white);
  font-size: 11px; font-weight: 500;
  color: var(--text-soft); cursor: pointer;
  transition: all 0.16s; display: flex;
  align-items: center; justify-content: center;
}
.bf-month-btn:hover { border-color: var(--green-light); background: var(--green-mist); color: var(--green-dark); }
.bf-month-btn.active { background: var(--green-dark); border-color: var(--green-dark); color: var(--white); }

/* QUIZ SECTION */
.quiz-wrapper { background: var(--white); border-radius: var(--radius-xl); border: 1px solid var(--beige-dark); overflow: hidden; box-shadow: var(--shadow-md); }
.quiz-top { background: linear-gradient(135deg, var(--green-dark), #3a7020); padding: 28px 36px; position: relative; overflow: hidden; }
.quiz-top::after { content: '?'; position: absolute; right: 24px; top: -10px; font-size: 120px; font-weight: 900; color: rgba(255,255,255,0.06); font-family: 'Noto Serif KR', serif; pointer-events: none; }
.quiz-header { display: flex; align-items: center; justify-content: space-between; }
.quiz-label { font-size: 11px; font-weight: 700; letter-spacing: 0.15em; color: rgba(255,255,255,0.65); text-transform: uppercase; margin-bottom: 4px; }
.quiz-points-display { display: flex; align-items: center; gap: 8px; }
.quiz-pts-badge { background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); border-radius: 20px; padding: 5px 14px; font-size: 12px; font-weight: 600; color: #c8f0a0; }
.quiz-body { padding: 36px; }
.quiz-q { font-family: 'Noto Serif KR', serif; font-size: 22px; font-weight: 600; color: var(--text-dark); margin-bottom: 28px; line-height: 1.5; }
.quiz-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px; }
.quiz-opt {
  padding: 14px 18px; border-radius: var(--radius-md);
  border: 1.5px solid var(--beige-dark);
  background: var(--beige);
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 14px; color: var(--text-dark);
  cursor: pointer; transition: all 0.16s;
  text-align: left; display: flex; align-items: center; gap: 10px;
}
.quiz-opt:not(.answered):hover { border-color: var(--green-light); background: var(--green-mist); color: var(--green-dark); }
.quiz-opt.correct { border-color: #3aaa3a; background: #e8f8e8; color: #1a6b1a; font-weight: 600; }
.quiz-opt.wrong { border-color: #e05050; background: #fee8e8; color: #a01010; }
.quiz-opt.dimmed { border-color: var(--beige-dark); background: var(--beige); color: var(--text-soft); opacity: 0.6; }
.quiz-opt-num { width: 24px; height: 24px; border-radius: 50%; border: 1.5px solid currentColor; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; flex-shrink: 0; }
.quiz-exp { background: var(--green-mist); border: 1px solid var(--green-pale); border-radius: var(--radius-md); padding: 16px 20px; font-size: 13px; color: var(--green-dark); line-height: 1.7; }
.quiz-exp::before { content: '💡 '; }
.quiz-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--beige-dark); flex-wrap: wrap; gap: 12px; }
.quiz-progress { font-size: 12px; color: var(--text-soft); }
.quiz-progress strong { color: var(--green-dark); font-weight: 700; font-size: 16px; }
.pts-toast {
  position: fixed; bottom: 32px; right: 32px;
  background: var(--green-dark); color: var(--white);
  padding: 14px 22px; border-radius: 16px;
  font-size: 14px; font-weight: 600;
  box-shadow: 0 8px 28px rgba(30,77,15,0.35);
  z-index: 999; animation: slideUp 0.3s ease;
}
@keyframes slideUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

/* NOTICE SECTION */
.notice-section { background: var(--green-mist); }
.notice-list { background: var(--white); border-radius: var(--radius-lg); border: 1px solid var(--beige-dark); overflow: hidden; box-shadow: var(--shadow-sm); }
.notice-row {
  display: flex; align-items: center; gap: 14px;
  padding: 16px 24px;
  border-bottom: 1px solid var(--beige);
  cursor: pointer; transition: background 0.14s;
}
.notice-row:last-child { border-bottom: none; }
.notice-row:hover { background: var(--beige); }
.notice-tag {
  font-size: 10px; font-weight: 700;
  padding: 3px 10px; border-radius: 20px;
  flex-shrink: 0;
}
.notice-title { flex: 1; font-size: 14px; color: var(--text-dark); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.notice-date { font-size: 11px; color: var(--text-soft); flex-shrink: 0; }
.notice-more {
  display: flex; align-items: center; justify-content: center;
  gap: 6px; padding: 14px;
  font-size: 13px; color: var(--text-soft);
  cursor: pointer; transition: color 0.14s;
  border-top: 1px solid var(--beige);
  background: var(--beige);
  border-bottom-left-radius: var(--radius-lg);
  border-bottom-right-radius: var(--radius-lg);
}
.notice-more:hover { color: var(--green-dark); }

/* COUPON BANNER */
.coupon-banner {
  background: linear-gradient(135deg, #2d1a6a, #5028b0);
  border-radius: var(--radius-lg);
  padding: 24px 32px;
  display: flex; align-items: center; gap: 20px;
  margin-top: 28px;
  position: relative; overflow: hidden;
}
.coupon-banner::after { content: '🎫'; position: absolute; right: 24px; top: 50%; transform: translateY(-50%) rotate(-8deg); font-size: 72px; opacity: 0.15; pointer-events: none; }
.coupon-title { font-family: 'Noto Serif KR', serif; font-size: 18px; font-weight: 700; color: var(--white); margin-bottom: 5px; }
.coupon-desc { font-size: 12px; color: rgba(255,255,255,0.65); line-height: 1.6; }
.coupon-pts { font-size: 32px; font-weight: 700; font-family: 'Noto Serif KR', serif; color: #c8a8ff; margin-right: 8px; }

/* FOOTER */
.footer { background: var(--green-dark); color: var(--white); padding: 48px 60px 32px; }
.footer-top { display: flex; gap: 48px; margin-bottom: 32px; flex-wrap: wrap; }
.footer-brand { font-family: 'Noto Serif KR', serif; font-size: 20px; font-weight: 700; margin-bottom: 10px; }
.footer-tagline { font-size: 12px; color: rgba(255,255,255,0.5); line-height: 1.8; max-width: 240px; }
.footer-col-title { font-size: 12px; font-weight: 700; margin-bottom: 12px; color: rgba(255,255,255,0.8); }
.footer-link { font-size: 12px; color: rgba(255,255,255,0.45); margin-bottom: 7px; cursor: pointer; transition: color 0.14s; }
.footer-link:hover { color: rgba(255,255,255,0.85); }
.footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; font-size: 11px; color: rgba(255,255,255,0.3); }

@media (max-width: 900px) {
  .hero { padding: 60px 28px; }
  .hero-title { font-size: 36px; }
  .section { padding: 52px 28px; }
  .birthflower-card { grid-template-columns: 1fr; }
  .bf-left { padding: 36px 28px; }
  .bf-right { min-height: 240px; }
  .quiz-opts { grid-template-columns: 1fr; }
  .quiz-body { padding: 24px; }
  .hero-decor { display: none; }
  .nav { padding: 0 20px; }
  .footer { padding: 40px 28px 28px; }
  .footer-top { flex-direction: column; gap: 28px; }
}
`;

/* ─────────────────────────────────────────────
   컴포넌트
───────────────────────────────────────────── */
export default function FloraHome() {
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [viewFlower, setViewFlower] = useState(todayFlower);

  const [quizAnswered, setQuizAnswered] = useState(null);
  const [points, setPoints] = useState(120);
  const [toast, setToast] = useState(null);
  const [noticeExpanded, setNoticeExpanded] = useState(false);

  const quizToShow = useMemo(() => QUIZZES[today.getDate() % QUIZZES.length], []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleMonthSelect = (idx) => {
    setSelectedMonth(idx);
    setViewFlower(BIRTH_FLOWERS[idx]);
  };

  const handleQuizAnswer = (idx) => {
    if (quizAnswered !== null) return;
    setQuizAnswered(idx);
    if (idx === quizToShow.answer) {
      setPoints((p) => p + 10);
      showToast("🎉 정답! +10점 적립됐어요!");
    } else {
      setPoints((p) => p + 5);
      showToast("😢 오답이에요. 그래도 +5점!");
    }
  };

  const visibleNotices = noticeExpanded ? NOTICES : NOTICES.slice(0, 3);

  const couponThreshold = 300;
  const progressPct = Math.min(100, Math.round((points / couponThreshold) * 100));

  return (
    <div className="flora-home">
      <style>{css}</style>



      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-text">
          <div className="hero-badge">🌱 Plant Gallery · 2025 Spring</div>
          <h1 className="hero-title">
            자연을 집 안으로,<br />
            <em>식물</em>과 함께하는 일상
          </h1>
          <p className="hero-sub">
            꽃말부터 재배법까지, 탄생화·퀴즈·농가 마켓까지.<br />
            당신의 식물 여정을 플로라와 함께 시작해 보세요.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">식물 도감 탐색 →</button>
            <button className="btn-outline">AI 병충해 진단</button>
          </div>
          <div className="hero-stats">
            {[
              { num: "240+", label: "등록된 식물" },
              { num: "4.2만", label: "플로라 회원" },
              { num: "32개", label: "제휴 농가" },
            ].map((s) => (
              <div key={s.label}>
                <div className="hero-stat-num">{s.num}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-decor">🌿</div>
      </section>

      {/* ── 오늘의 탄생화 ── */}
      <section className="section">
        <div className="section-header">
          <div className="section-tag">Today's Birth Flower</div>
          <h2 className="section-title">오늘의 탄생화</h2>
          <p className="section-desc">{dateStr} · 매일 자정 자동 업데이트됩니다</p>
        </div>

        <div
          className="birthflower-card"
          style={{ background: `linear-gradient(135deg, ${viewFlower.color} 0%, #ffffff 60%)` }}
        >
          <div className="bf-left">
            <span className="bf-date-badge">
              {today.getMonth() + 1}월의 탄생화 · {viewFlower.season}
            </span>
            <div className="bf-name">{viewFlower.name}</div>
            <div className="bf-latin">{viewFlower.latin}</div>
            <div className="bf-meaning">{viewFlower.meaning}</div>
            <div className="bf-actions">
              <button
                className="bf-action-btn bf-action-share"
                onClick={() => showToast("🔗 탄생화 카드가 공유됐어요!")}
              >
                🔗 공유하기
              </button>
              <button
                className="bf-action-btn bf-action-delivery"
                onClick={() => showToast("🚚 생화 당일 배달 페이지로 이동합니다!")}
              >
                🌸 생화 당일 배달
              </button>
              <button
                className="bf-action-btn bf-action-sub"
                onClick={() => showToast("📦 정기구독 플랜 선택 페이지로 이동합니다!")}
              >
                📦 정기구독
              </button>
            </div>

            {/* 월별 탄생화 탐색 */}
            <div className="bf-month-nav">
              {BIRTH_FLOWERS.map((f, i) => (
                <button
                  key={i}
                  className={`bf-month-btn${selectedMonth === i ? " active" : ""}`}
                  onClick={() => handleMonthSelect(i)}
                  title={`${i + 1}월 · ${f.name}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="bf-right" style={{ background: `linear-gradient(160deg, ${viewFlower.color} 0%, ${viewFlower.color}88 100%)` }}>
            <div className="bf-emoji-bg">{viewFlower.emoji}</div>
            <div className="bf-emoji-main">{viewFlower.emoji}</div>
            <div className="bf-season-chip" style={{ color: viewFlower.accent }}>
              {viewFlower.season} 대표 꽃
            </div>
          </div>
        </div>
      </section>

      {/* ── 오늘의 퀴즈 ── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header">
          <div className="section-tag">Daily Quiz</div>
          <h2 className="section-title">오늘의 식물 퀴즈</h2>
          <p className="section-desc">정답 +10점 · 오답이어도 참여하면 +5점 · 포인트 모아 쿠폰 받기</p>
        </div>

        <div className="quiz-wrapper">
          {/* 상단 포인트 바 */}
          <div className="quiz-top">
            <div className="quiz-header">
              <div>
                <div className="quiz-label">Daily Quiz · {dateStr}</div>
                <div style={{ color: "#c8f0a0", fontSize: 16, fontWeight: 600 }}>
                  매일 새 문제가 출제됩니다
                </div>
              </div>
              <div className="quiz-points-display">
                <div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", marginBottom: 3 }}>
                    내 포인트
                  </div>
                  <div className="quiz-pts-badge">{points.toLocaleString()}P</div>
                </div>
              </div>
            </div>

            {/* 포인트 진행 바 */}
            <div style={{ marginTop: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.55)", marginBottom: 6 }}>
                <span>쿠폰까지 {couponThreshold - points > 0 ? `${couponThreshold - points}P` : "달성 완료! 🎉"}</span>
                <span>{progressPct}%</span>
              </div>
              <div style={{ height: 6, background: "rgba(255,255,255,0.15)", borderRadius: 3, overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    borderRadius: 3,
                    background: "linear-gradient(90deg, #a0e060, #c8f0a0)",
                    width: `${progressPct}%`,
                    transition: "width 0.6s ease",
                  }}
                />
              </div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 5 }}>
                300P 달성 시 5% 할인 쿠폰 자동 지급
              </div>
            </div>
          </div>

          {/* 퀴즈 본문 */}
          <div className="quiz-body">
            <div className="quiz-q">Q. {quizToShow.question}</div>
            <div className="quiz-opts">
              {quizToShow.options.map((opt, i) => {
                let cls = "quiz-opt";
                if (quizAnswered !== null) {
                  if (i === quizToShow.answer) cls += " correct";
                  else if (i === quizAnswered) cls += " wrong";
                  else cls += " dimmed";
                  cls += " answered";
                }
                return (
                  <button key={i} className={cls} onClick={() => handleQuizAnswer(i)}>
                    <span className="quiz-opt-num">{["①", "②", "③", "④"][i]}</span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {quizAnswered !== null && (
              <div className="quiz-exp">{quizToShow.explanation}</div>
            )}

            <div className="quiz-footer">
              <div className="quiz-progress">
                누적 포인트 <strong>{points.toLocaleString()}P</strong>
                <span style={{ fontSize: 11, color: "var(--text-soft)", marginLeft: 8 }}>
                  (300P 달성 시 5% 쿠폰 지급)
                </span>
              </div>
              {quizAnswered === null ? (
                <span style={{ fontSize: 12, color: "var(--text-soft)" }}>
                  정답 +10P · 오답 +5P
                </span>
              ) : (
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: quizAnswered === quizToShow.answer ? "#1a6b1a" : "#c03030",
                  }}
                >
                  {quizAnswered === quizToShow.answer ? "🎉 정답!" : "😢 오답"}{" "}
                  +{quizAnswered === quizToShow.answer ? 10 : 5}P
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 쿠폰 진행 배너 */}
        <div className="coupon-banner">
          <div style={{ flex: 1 }}>
            <div className="coupon-title">🎫 포인트 쿠폰 시스템</div>
            <div className="coupon-desc">
              퀴즈 참여·미션 완료로 포인트를 모으면 마켓 할인 쿠폰을 드려요.
              <br />
              300P → 5% 쿠폰 · 500P → 10% 쿠폰 · 1000P → 20% 쿠폰
            </div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>현재</div>
            <span className="coupon-pts">{points.toLocaleString()}P</span>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.65)" }}>/ 300P</span>
          </div>
        </div>
      </section>

      {/* ── 공지사항 ── */}
      <section className="section notice-section">
        <div
          className="section-header"
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}
        >
          <div>
            <div className="section-tag">Notice</div>
            <h2 className="section-title">공지사항</h2>
          </div>
          <button
            style={{
              fontSize: 13,
              color: "var(--green-mid)",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Noto Sans KR', sans-serif",
              marginBottom: 8,
            }}
            onClick={() => showToast("📢 전체 공지사항 페이지로 이동합니다!")}
          >
            전체보기 →
          </button>
        </div>

        <div className="notice-list">
          {visibleNotices.map((n) => {
            const tc = tagColors[n.tag] || tagColors["공지"];
            return (
              <div
                key={n.id}
                className="notice-row"
                onClick={() => showToast(`📋 "${n.title}" 공지를 확인합니다.`)}
              >
                <span
                  className="notice-tag"
                  style={{ background: tc.bg, color: tc.text }}
                >
                  {n.tag}
                </span>
                <span className="notice-title">{n.title}</span>
                <span className="notice-date">{n.date}</span>
              </div>
            );
          })}
          <div className="notice-more" onClick={() => setNoticeExpanded((v) => !v)}>
            {noticeExpanded ? "▲ 접기" : "▼ 더 보기"}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div style={{ flex: 2 }}>
            <div className="footer-brand">🌿 플로라</div>
            <div className="footer-tagline">
              꽃말부터 재배법까지, 탄생화·마켓·커뮤니티까지.
              <br />
              식물과 함께하는 일상을 플로라와 함께 시작하세요.
            </div>
          </div>
          {[
            { title: "서비스", links: ["식물 도감", "AI 진단", "마켓", "성장일기"] },
            { title: "커뮤니티", links: ["게시판", "지역 중고", "전문가 Q&A"] },
            { title: "고객지원", links: ["공지사항", "FAQ", "1:1 문의", "개인정보처리방침"] },
          ].map((col) => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              {col.links.map((l) => (
                <div key={l} className="footer-link">{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">© 2025 Flora Inc. All rights reserved.</div>
      </footer>

      {/* TOAST */}
      {toast && <div className="pts-toast">{toast}</div>}
    </div>
  );
}
