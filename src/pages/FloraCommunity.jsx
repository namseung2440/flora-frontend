import { useState } from "react";

const S = `
  .comm-wrap { min-height:100vh; background:#f8faf6; font-family:'Noto Sans KR',sans-serif; }
  .comm-header { background:#fff; border-bottom:1px solid #e8f0e4; padding:20px 24px; display:flex; align-items:center; justify-content:space-between; }
  .comm-title { font-size:20px; font-weight:700; color:#2d6a4f; }
  .comm-write-btn { background:#2d6a4f; color:#fff; border:none; border-radius:20px; padding:8px 18px; font-size:14px; cursor:pointer; }
  .comm-tabs { display:flex; gap:8px; padding:16px 24px; background:#fff; border-bottom:1px solid #e8f0e4; overflow-x:auto; }
  .comm-tab { padding:7px 16px; border-radius:20px; border:1.5px solid #cde8d8; background:#fff; color:#2d6a4f; font-size:13px; cursor:pointer; white-space:nowrap; }
  .comm-tab.active { background:#2d6a4f; color:#fff; border-color:#2d6a4f; }
  .comm-body { max-width:800px; margin:0 auto; padding:20px 16px; }
  .comm-post { background:#fff; border-radius:14px; padding:18px; margin-bottom:12px; border:1px solid #e8f0e4; cursor:pointer; transition:box-shadow .2s; }
  .comm-post:hover { box-shadow:0 4px 16px #2d6a4f18; }
  .post-top { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
  .post-cat { font-size:11px; padding:3px 10px; border-radius:10px; background:#e8f5ee; color:#2d6a4f; font-weight:600; }
  .post-title { font-size:15px; font-weight:600; color:#1a3c2a; margin-bottom:6px; }
  .post-preview { font-size:13px; color:#666; line-height:1.5; margin-bottom:10px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
  .post-meta { display:flex; align-items:center; gap:12px; font-size:12px; color:#999; }
  .post-meta span { display:flex; align-items:center; gap:4px; }
  .post-grade { font-size:11px; padding:2px 8px; border-radius:8px; background:#fff3cd; color:#856404; font-weight:600; }
  .write-modal { position:fixed; inset:0; background:#0008; z-index:100; display:flex; align-items:center; justify-content:center; padding:16px; }
  .write-box { background:#fff; border-radius:20px; padding:28px; width:100%; max-width:540px; }
  .write-box h3 { font-size:18px; font-weight:700; color:#2d6a4f; margin-bottom:20px; }
  .write-field { margin-bottom:14px; }
  .write-field label { font-size:13px; color:#555; font-weight:600; display:block; margin-bottom:6px; }
  .write-field input, .write-field textarea, .write-field select { width:100%; border:1.5px solid #e0ede6; border-radius:10px; padding:10px 14px; font-size:14px; outline:none; font-family:inherit; box-sizing:border-box; }
  .write-field textarea { height:120px; resize:none; }
  .write-field input:focus, .write-field textarea:focus { border-color:#2d6a4f; }
  .write-actions { display:flex; gap:10px; justify-content:flex-end; margin-top:8px; }
  .write-cancel { background:#f0f0f0; color:#555; border:none; border-radius:10px; padding:10px 20px; cursor:pointer; }
  .write-submit { background:#2d6a4f; color:#fff; border:none; border-radius:10px; padding:10px 20px; cursor:pointer; }
  .grade-banner { background:linear-gradient(135deg,#2d6a4f,#52b788); border-radius:14px; padding:16px 20px; margin-bottom:16px; color:#fff; display:flex; align-items:center; gap:14px; }
  .grade-info h4 { font-size:14px; font-weight:700; margin-bottom:4px; }
  .grade-info p { font-size:12px; opacity:.85; }
  .grade-bar-wrap { flex:1; background:#ffffff30; border-radius:10px; height:8px; margin-top:8px; }
  .grade-bar { background:#fff; border-radius:10px; height:8px; }
  .empty { text-align:center; padding:40px; color:#aaa; font-size:14px; }
`;

const CATEGORIES = ["전체", "자랑", "식물추천", "상담", "중고거래"];

const GRADES = [
  { name: "씨앗", min: 0, max: 100, color: "#8B4513", bg: "#fff3cd" },
  { name: "새싹", min: 100, max: 300, color: "#2d6a4f", bg: "#e8f5ee" },
  { name: "꽃봉오리", min: 300, max: 700, color: "#e76f51", bg: "#fde8ef" },
  { name: "만개", min: 700, max: 1500, color: "#9b59b6", bg: "#f3e8ff" },
  { name: "정원사", min: 1500, max: 9999, color: "#f39c12", bg: "#fff3cd" },
];

const DUMMY_POSTS = [
  { id: 1, cat: "자랑", title: "드디어 몬스테라 새잎 올라왔어요! 🌿", preview: "3달째 기다렸는데 드디어 새잎이 올라오고 있어요. 분갈이 후에 뿌리가 안정되면서 이제야 성장하는 것 같아요!", author: "식물집사", grade: "꽃봉오리", likes: 42, comments: 8, time: "2시간 전", points: 450 },
  { id: 2, cat: "상담", title: "화분 흙이 자꾸 하얗게 변해요ㅠㅠ", preview: "물을 줄 때마다 흙 표면이 하얀 가루 같은 게 생기는데 혹시 곰팡이인가요? 어떻게 해야 할까요?", author: "초보식물러", grade: "씨앗", likes: 15, comments: 23, time: "5시간 전", points: 30 },
  { id: 3, cat: "식물추천", title: "4월에 기르기 좋은 식물 추천해드려요 🌸", preview: "봄이 되면서 화원에 다양한 식물들이 나왔어요. 초보자도 쉽게 기를 수 있는 봄 식물들 정리해봤습니다.", author: "가든마스터", grade: "정원사", likes: 87, comments: 31, time: "1일 전", points: 2100 },
  { id: 4, cat: "중고거래", title: "[판매] 스투키 소분해요 - 서울 강남 직거래", preview: "키우던 스투키가 너무 많이 번식해서 소분합니다. 건강하고 뿌리도 잘 내려있어요. 화분 포함 5천원", author: "플랜트마켓", grade: "새싹", likes: 6, comments: 12, time: "3시간 전", points: 210 },
  { id: 5, cat: "자랑", title: "베란다 가드닝 1년 결산 사진 🏡", preview: "작년 봄부터 시작한 베란다 가드닝이 어느새 1년이 됐네요. 처음엔 화분 3개로 시작했는데 지금은 30개...", author: "베란다정원", grade: "만개", likes: 134, comments: 45, time: "2일 전", points: 980 },
];

export default function FloraCommunity() {
  const [cat, setCat] = useState("전체");
  const [showWrite, setShowWrite] = useState(false);
  const [posts, setPosts] = useState(DUMMY_POSTS);
  const [form, setForm] = useState({ cat: "자랑", title: "", content: "" });
  const myPoints = 450;
  const myGrade = GRADES.find(g => myPoints >= g.min && myPoints < g.max) || GRADES[0];
  const nextGrade = GRADES[GRADES.indexOf(myGrade) + 1];

  const filtered = cat === "전체" ? posts : posts.filter(p => p.cat === cat);

  const handleSubmit = () => {
    if (!form.title || !form.content) return;
    setPosts([{ id: Date.now(), cat: form.cat, title: form.title, preview: form.content, author: "나", grade: myGrade.name, likes: 0, comments: 0, time: "방금", points: myPoints }, ...posts]);
    setForm({ cat: "자랑", title: "", content: "" });
    setShowWrite(false);
  };

  return (
    <div className="comm-wrap">
      <style>{S}</style>
      <div className="comm-header">
        <div className="comm-title">💬 커뮤니티</div>
        <button className="comm-write-btn" onClick={() => setShowWrite(true)}>✏️ 글쓰기</button>
      </div>
      <div className="comm-tabs">
        {CATEGORIES.map(c => (
          <button key={c} className={`comm-tab${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="comm-body">
        <div className="grade-banner">
          <div style={{ fontSize: 36 }}>🌸</div>
          <div className="grade-info" style={{ flex: 1 }}>
            <h4>나의 등급: <span style={{ background: myGrade.bg, color: myGrade.color, padding: "2px 8px", borderRadius: 8 }}>{myGrade.name}</span></h4>
            <p>{myPoints}P {nextGrade ? `→ ${nextGrade.name}까지 ${nextGrade.min - myPoints}P 남음` : "최고 등급 달성!"}</p>
            {nextGrade && <div className="grade-bar-wrap"><div className="grade-bar" style={{ width: `${((myPoints - myGrade.min) / (myGrade.max - myGrade.min)) * 100}%` }} /></div>}
          </div>
        </div>
        {filtered.length === 0 ? <div className="empty">게시글이 없어요</div> : filtered.map(p => (
          <div key={p.id} className="comm-post">
            <div className="post-top">
              <span className="post-cat">{p.cat}</span>
              <span className="post-grade" style={{ background: (GRADES.find(g => g.name === p.grade) || GRADES[0]).bg, color: (GRADES.find(g => g.name === p.grade) || GRADES[0]).color }}>{p.grade}</span>
              <span style={{ fontSize: 12, color: "#999", marginLeft: "auto" }}>{p.time}</span>
            </div>
            <div className="post-title">{p.title}</div>
            <div className="post-preview">{p.preview}</div>
            <div className="post-meta">
              <span>👤 {p.author}</span>
              <span>❤️ {p.likes}</span>
              <span>💬 {p.comments}</span>
            </div>
          </div>
        ))}
      </div>
      {showWrite && (
        <div className="write-modal" onClick={e => e.target === e.currentTarget && setShowWrite(false)}>
          <div className="write-box">
            <h3>✏️ 게시글 작성</h3>
            <div className="write-field">
              <label>카테고리</label>
              <select value={form.cat} onChange={e => setForm({ ...form, cat: e.target.value })}>
                {CATEGORIES.filter(c => c !== "전체").map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="write-field">
              <label>제목</label>
              <input placeholder="제목을 입력하세요" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="write-field">
              <label>내용</label>
              <textarea placeholder="내용을 입력하세요" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
            </div>
            <div className="write-actions">
              <button className="write-cancel" onClick={() => setShowWrite(false)}>취소</button>
              <button className="write-submit" onClick={handleSubmit}>등록</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
