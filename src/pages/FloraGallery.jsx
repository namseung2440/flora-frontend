import { useState, useMemo, useRef, useEffect } from "react";

/* ── 더미 데이터 ── */
const PLANTS = [
  { id:1, name:"벚꽃", latin:"Prunus serrulata", meaning:"순결한 아름다움", season:"봄", light:"밝은 햇빛", water:"주 2회", soil:"배수 좋은 흙", care:"초급", petSafe:true, tags:["봄꽃","관상용","야외"], companion:["튤립","라벤더"], month:[3,4], emoji:"🌸", color:"#fce8f3", accent:"#e060a0" },
  { id:2, name:"해바라기", latin:"Helianthus annuus", meaning:"당신만 바라봐요", season:"여름", light:"직사광선", water:"주 3회", soil:"비옥한 토양", care:"초급", petSafe:true, tags:["여름","씨앗","야외"], companion:["클로버","국화"], month:[7,8], emoji:"🌻", color:"#fff8e0", accent:"#d0a020" },
  { id:3, name:"튤립", latin:"Tulipa gesneriana", meaning:"사랑의 고백", season:"봄", light:"반양지", water:"주 1회", soil:"배수 좋은 흙", care:"중급", petSafe:false, tags:["봄꽃","구근","실내"], companion:["벚꽃","장미"], month:[4,5], emoji:"🌷", color:"#fde8f8", accent:"#c060b0" },
  { id:4, name:"클로버", latin:"Trifolium repens", meaning:"행운", season:"봄/여름", light:"양지", water:"주 2회", soil:"일반 토양", care:"초급", petSafe:true, tags:["행운","야생화","실내"], companion:["해바라기","라벤더"], month:[4,5,6], emoji:"🍀", color:"#e8f8e0", accent:"#40a040" },
  { id:5, name:"장미", latin:"Rosa", meaning:"사랑", season:"봄/가을", light:"직사광선", water:"주 2-3회", soil:"유기질 풍부", care:"고급", petSafe:false, tags:["사계절","향기","야외"], companion:["라벤더","클로버"], month:[5,6,9,10], emoji:"🌹", color:"#ffe8e8", accent:"#d04040" },
  { id:6, name:"연꽃", latin:"Nelumbo nucifera", meaning:"순결", season:"여름", light:"직사광선", water:"수생식물", soil:"진흙", care:"중급", petSafe:true, tags:["수생","여름","야외"], companion:["클로버"], month:[7,8], emoji:"🪷", color:"#f0e8fd", accent:"#8040c0" },
  { id:7, name:"국화", latin:"Chrysanthemum", meaning:"진실된 마음", season:"가을", light:"양지", water:"주 2회", soil:"배수 좋은 흙", care:"중급", petSafe:false, tags:["가을","국화","야외"], companion:["해바라기","클로버"], month:[9,10,11], emoji:"🌼", color:"#fffbe0", accent:"#c09020" },
  { id:8, name:"라벤더", latin:"Lavandula", meaning:"침묵의 사랑", season:"여름", light:"직사광선", water:"주 1회", soil:"건조한 흙", care:"중급", petSafe:true, tags:["허브","향기","실내"], companion:["장미","벚꽃"], month:[6,7,8], emoji:"💜", color:"#f0e8fd", accent:"#7040c0" },
  { id:9, name:"몬스테라", latin:"Monstera deliciosa", meaning:"깊은 관계", season:"사계절", light:"반음지", water:"주 1회", soil:"배수 좋은 흙", care:"초급", petSafe:false, tags:["실내","공기정화","열대"], companion:["스투키","포토스"], month:[1,2,3,4,5,6,7,8,9,10,11,12], emoji:"🌿", color:"#e0f8e8", accent:"#207840" },
  { id:10, name:"스투키", latin:"Sansevieria cylindrica", meaning:"관용", season:"사계절", light:"반음지", water:"월 1-2회", soil:"선인장 흙", care:"초급", petSafe:false, tags:["실내","공기정화","건조"], companion:["몬스테라"], month:[1,2,3,4,5,6,7,8,9,10,11,12], emoji:"🪴", color:"#e8f4e0", accent:"#507030" },
  { id:11, name:"수국", latin:"Hydrangea", meaning:"진심", season:"여름", light:"반양지", water:"주 3회", soil:"산성 토양", care:"중급", petSafe:false, tags:["여름","꽃다발","야외"], companion:["장미","튤립"], month:[6,7,8], emoji:"💠", color:"#e8eafd", accent:"#4050d0" },
  { id:12, name:"포인세티아", latin:"Euphorbia pulcherrima", meaning:"축복", season:"겨울", light:"밝은 햇빛", water:"주 1회", soil:"배수 좋은 흙", care:"중급", petSafe:false, tags:["겨울","크리스마스","실내"], companion:["클로버"], month:[11,12,1], emoji:"⭐", color:"#ffe8e8", accent:"#c02020" },
];

const CHAT_PRESETS = [
  "우리 집 식물 잎이 노랗게 변했어요",
  "반려견과 함께 키울 수 있는 식물 추천해줘",
  "이번 달에 심기 좋은 식물이 뭔가요?",
  "물을 얼마나 자주 줘야 하나요?",
];

const BOT_RESPONSES = {
  "노랗": "잎이 노래지는 원인은 다양해요.\n\n1️⃣ 과습 — 뿌리가 썩으면 잎이 노래져요. 흙을 만져보고 축축하면 물주기를 줄여보세요.\n2️⃣ 햇빛 부족 — 밝은 창가로 옮겨주세요.\n3️⃣ 영양 부족 — 봄/여름에 액체 비료를 월 1-2회 주세요.\n\n사진을 올려주시면 AI가 더 정확히 진단해 드려요! 📸",
  "반려": "🐾 반려동물에게 안전한 식물을 추천해 드려요!\n\n✅ 안전한 식물\n• 클로버 — 키우기 쉽고 귀여워요\n• 라벤더 — 향기로운 허브\n• 해바라기 — 밝고 화사해요\n• 벚꽃 — 봄에 최고!\n\n❌ 주의가 필요한 식물\n• 튤립, 장미, 몬스테라 등은 독성이 있어 섭취 시 위험해요.\n\n더 자세한 정보는 식물 카드의 🐾 안전 뱃지를 확인하세요!",
  "추천": `이번 달(${new Date().getMonth()+1}월)에 키우기 좋은 식물을 추천해 드려요! 🌿\n\n${PLANTS.filter(p=>p.month.includes(new Date().getMonth()+1)).slice(0,3).map(p=>`• ${p.emoji} ${p.name} — "${p.meaning}"`).join('\n')}\n\n위 식물들은 현재 계절에 잘 자라요. 도감에서 자세한 정보를 확인해 보세요!`,
  "물": "물주기 가이드 💧\n\n• 초급 식물 (몬스테라, 클로버): 흙 표면이 마르면 주세요\n• 중급 식물 (튤립, 라벤더): 2-3일 간격으로 소량\n• 다육/선인장: 흙이 완전히 마른 후 듬뿍\n\n💡 팁: 화분 바닥에 구멍이 없으면 과습 위험! 물이 빠지는 화분을 사용하세요.",
  "default": "안녕하세요! 플로라 AI 식물 상담봇이에요 🌿\n\n어떤 식물에 대해 궁금하신가요? 아래와 같은 질문을 해보세요.\n• 잎이 변색되거나 이상해 보일 때\n• 반려동물에게 안전한 식물 추천\n• 이번 달 추천 식물\n• 물주기·햇빛·토양 관리법",
};

const curMonth = new Date().getMonth() + 1;

/* ── CSS ── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;600;700&family=Noto+Sans+KR:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --gd:#1e4d0f;--gm:#2d7a1a;--gl:#5aaa3a;--gp:#c8e8b0;--gmist:#edf8e4;
  --beige:#f8f4ee;--bd:#ede5d8;--brown:#7a5420;
  --td:#1a1a10;--tm:#44442a;--ts:#7a7a5a;
  --white:#ffffff;--r-md:14px;--r-lg:22px;--r-xl:32px;
  --sh-sm:0 2px 8px rgba(0,0,0,.06);--sh-md:0 6px 24px rgba(0,0,0,.09);
}
.fg{min-height:100vh;background:var(--beige);font-family:'Noto Sans KR',sans-serif;color:var(--td)}
.page-header{background:linear-gradient(150deg,var(--gmist) 0%,var(--beige) 60%);padding:56px 60px 40px;border-bottom:1px solid var(--bd)}
.pg-tag{font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--gl);margin-bottom:8px}
.pg-title{font-family:'Noto Serif KR',serif;font-size:38px;font-weight:700;color:var(--gd);margin-bottom:8px;letter-spacing:-.02em}
.pg-desc{font-size:14px;color:var(--ts);line-height:1.7}
.main-wrap{display:grid;grid-template-columns:260px 1fr;gap:0;min-height:calc(100vh - 200px)}
.sidebar{background:var(--white);border-right:1px solid var(--bd);padding:28px 20px;position:sticky;top:0;height:fit-content}
.sb-title{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--ts);margin-bottom:12px}
.sb-section{margin-bottom:28px}
.search-wrap{position:relative;margin-bottom:20px}
.search-input{width:100%;padding:10px 16px 10px 38px;border-radius:24px;border:1.5px solid var(--bd);background:var(--beige);font-family:'Noto Sans KR',sans-serif;font-size:13px;color:var(--td);outline:none;transition:all .18s}
.search-input:focus{border-color:var(--gm);background:var(--white);box-shadow:0 0 0 3px rgba(45,122,26,.1)}
.search-icon{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:14px;pointer-events:none}
.filter-chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{padding:6px 13px;border-radius:20px;border:1.5px solid var(--bd);background:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:12px;color:var(--tm);cursor:pointer;transition:all .16s;white-space:nowrap}
.chip:hover{border-color:var(--gl);background:var(--gmist);color:var(--gd)}
.chip.on{border-color:var(--gm);background:var(--gm);color:var(--white)}
.month-rec{background:var(--gmist);border:1px solid var(--gp);border-radius:var(--r-md);padding:14px 16px}
.month-rec-title{font-size:12px;font-weight:600;color:var(--gd);margin-bottom:8px}
.month-plant-row{display:flex;align-items:center;gap:8px;padding:5px 0;font-size:12px;color:var(--tm);cursor:pointer;border-bottom:1px solid rgba(0,0,0,.04)}
.month-plant-row:last-child{border-bottom:none}
.month-plant-row:hover{color:var(--gd)}
.content-area{padding:28px 36px}
.toolbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:22px;flex-wrap:wrap;gap:10px}
.result-count{font-size:13px;color:var(--ts)}
.result-count strong{color:var(--gd);font-weight:700}
.cmp-badge{background:var(--gd);color:var(--white);border:none;border-radius:20px;padding:7px 16px;font-family:'Noto Sans KR',sans-serif;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:6px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:18px}
.pcard{background:var(--white);border-radius:var(--r-lg);border:1px solid var(--bd);overflow:hidden;cursor:pointer;transition:all .22s;box-shadow:var(--sh-sm);position:relative}
.pcard:hover{transform:translateY(-4px);box-shadow:var(--sh-md)}
.pcard-img{height:150px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.pcard-emoji{font-size:72px;line-height:1;filter:drop-shadow(0 4px 12px rgba(0,0,0,.1));transition:transform .3s}
.pcard:hover .pcard-emoji{transform:scale(1.08)}
.pcard-pet{position:absolute;top:8px;left:8px;font-size:10px;font-weight:700;padding:3px 9px;border-radius:20px}
.pet-safe{background:rgba(200,240,180,.92);color:#1a6030}
.pet-toxic{background:rgba(255,220,200,.92);color:#a03020}
.pcard-fav{position:absolute;top:8px;right:8px;width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.9);border:none;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center;transition:all .16s;z-index:2}
.pcard-fav:hover{transform:scale(1.18)}
.pcard-cmp{position:absolute;bottom:8px;right:8px;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.9);border:1.5px solid var(--bd);cursor:pointer;font-size:12px;display:flex;align-items:center;justify-content:center;transition:all .16s;z-index:2}
.pcard-cmp.on{background:var(--gd);border-color:var(--gd);color:var(--white)}
.pcard-body{padding:14px}
.pcard-name{font-family:'Noto Serif KR',serif;font-size:15px;font-weight:700;color:var(--gd)}
.pcard-latin{font-size:10px;color:var(--ts);font-style:italic;margin-top:2px}
.pcard-meaning{margin-top:8px;padding:7px 10px;background:var(--beige);border-radius:8px;font-size:11px;color:var(--tm)}
.pcard-meaning b{color:var(--brown)}
.pcard-tags{display:flex;gap:4px;margin-top:8px;flex-wrap:wrap}
.ptag{font-size:10px;padding:2px 8px;border-radius:8px;background:var(--gmist);color:var(--gm)}
.no-results{text-align:center;padding:60px 20px;color:var(--ts);font-size:14px}
/* 비교 모달 */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:500;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px)}
.cmp-modal{background:var(--white);border-radius:var(--r-xl);padding:36px;max-width:680px;width:100%;max-height:88vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,.18)}
.cmp-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:20px}
.cmp-col{border:1px solid var(--bd);border-radius:var(--r-lg);overflow:hidden}
.cmp-col-head{padding:20px;text-align:center}
.cmp-col-name{font-family:'Noto Serif KR',serif;font-size:18px;font-weight:700;color:var(--gd)}
.cmp-row{display:flex;justify-content:space-between;padding:8px 16px;border-bottom:1px solid var(--beige);font-size:12px}
.cmp-label{color:var(--ts)}
.cmp-val{font-weight:600;color:var(--td)}
/* 식물 상세 모달 */
.detail-modal{background:var(--white);border-radius:var(--r-xl);padding:0;max-width:520px;width:100%;max-height:88vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,.18)}
.detail-hero{height:200px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border-radius:var(--r-xl) var(--r-xl) 0 0}
.detail-emoji{font-size:100px;filter:drop-shadow(0 8px 20px rgba(0,0,0,.12))}
.detail-close{position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.85);border:none;cursor:pointer;font-size:16px;display:flex;align-items:center;justify-content:center}
.detail-body{padding:28px}
.detail-name{font-family:'Noto Serif KR',serif;font-size:26px;font-weight:700;color:var(--gd)}
.detail-latin{font-size:12px;color:var(--ts);font-style:italic;margin-bottom:4px}
.detail-meaning{font-family:'Noto Serif KR',serif;font-size:18px;color:var(--tm);margin:14px 0;padding:14px 18px;background:var(--gmist);border-radius:var(--r-md)}
.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0}
.info-card{background:var(--beige);border-radius:10px;padding:11px 13px}
.info-label{font-size:10px;color:var(--ts);margin-bottom:4px}
.info-val{font-size:13px;font-weight:500}
.companion-row{display:flex;align-items:center;gap:10px;padding:10px 14px;background:var(--gmist);border-radius:var(--r-md);cursor:pointer;transition:all .16s;margin-bottom:8px;border:1px solid var(--gp)}
.companion-row:hover{border-color:var(--gl);transform:translateX(3px)}
/* AI 챗봇 */
.ai-panel{background:linear-gradient(150deg,#1e4d0f,#2d7a1a);min-height:calc(100vh - 200px);padding:36px}
.ai-header{color:var(--white);margin-bottom:24px}
.ai-live{width:8px;height:8px;border-radius:50%;background:#a0f060;display:inline-block;margin-right:6px;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
.chat-window{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:var(--r-lg);padding:20px;min-height:340px;max-height:400px;overflow-y:auto;margin-bottom:14px;display:flex;flex-direction:column;gap:12px}
.chat-bot-msg{background:rgba(255,255,255,.13);border-radius:0 12px 12px 12px;padding:12px 16px;font-size:12px;line-height:1.7;max-width:88%;color:rgba(255,255,255,.9);white-space:pre-line}
.chat-user-msg{background:#5aaa3a;border-radius:12px 0 12px 12px;padding:12px 16px;font-size:12px;line-height:1.7;max-width:88%;margin-left:auto;color:var(--white)}
.chat-input-row{display:flex;gap:8px}
.chat-input{flex:1;padding:11px 16px;border-radius:22px;border:1.5px solid rgba(255,255,255,.2);background:rgba(255,255,255,.1);color:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:13px;outline:none}
.chat-input::placeholder{color:rgba(255,255,255,.4)}
.chat-input:focus{border-color:rgba(255,255,255,.45);background:rgba(255,255,255,.15)}
.chat-send{padding:11px 18px;border-radius:22px;border:none;background:#5aaa3a;color:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:13px;font-weight:600;cursor:pointer;transition:background .16s}
.chat-send:hover{background:#4a9030}
.preset-chips{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:14px}
.preset-chip{padding:6px 13px;border-radius:20px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:rgba(255,255,255,.75);font-family:'Noto Sans KR',sans-serif;font-size:11px;cursor:pointer;transition:all .16s}
.preset-chip:hover{background:rgba(255,255,255,.18);color:var(--white)}
/* 탭 */
.tab-bar{display:flex;border-bottom:2px solid var(--bd);margin-bottom:0}
.tab-btn{padding:12px 24px;border:none;background:none;font-family:'Noto Sans KR',sans-serif;font-size:14px;font-weight:500;cursor:pointer;color:var(--ts);border-bottom:2.5px solid transparent;margin-bottom:-2px;transition:all .18s;white-space:nowrap}
.tab-btn.on{color:var(--gd);border-bottom-color:var(--gd)}
@media(max-width:900px){
  .main-wrap{grid-template-columns:1fr}
  .sidebar{position:relative;height:auto;border-right:none;border-bottom:1px solid var(--bd)}
  .page-header{padding:40px 24px 28px}
  .content-area{padding:20px 16px}
  .ai-panel{padding:20px}
}
`;

function getBotReply(text) {
  for (const [key, val] of Object.entries(BOT_RESPONSES)) {
    if (key !== "default" && text.includes(key)) return val;
  }
  const plant = PLANTS.find(p => text.includes(p.name));
  if (plant) return `${plant.emoji} **${plant.name}** 에 대해 알려드릴게요!\n\n• 꽃말: "${plant.meaning}"\n• 계절: ${plant.season}\n• 햇빛: ${plant.light}\n• 물주기: ${plant.water}\n• 관리 난이도: ${plant.care}\n• 반려동물 안전: ${plant.petSafe ? "✅ 안전" : "⚠️ 주의 필요"}\n\n더 자세한 정보는 도감 카드를 눌러보세요!`;
  return BOT_RESPONSES.default;
}

export default function FloraGallery() {
  const [tab, setTab] = useState("gallery"); // gallery | ai
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(new Set());
  const [favs, setFavs] = useState(new Set([1, 5]));
  const [cmpList, setCmpList] = useState([]);
  const [showCmp, setShowCmp] = useState(false);
  const [selPlant, setSelPlant] = useState(null);
  const [chatMsgs, setChatMsgs] = useState([{ role: "bot", text: BOT_RESPONSES.default }]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [chatMsgs, isTyping]);

  const monthRec = useMemo(() => PLANTS.filter(p => p.month.includes(curMonth)), []);

  const FILTER_OPTS = [
    { label: "🐾 반려동물 안전", key: "pet" },
    { label: "❤️ 즐겨찾기", key: "fav" },
    { label: "🌸 봄", key: "봄" }, { label: "🌞 여름", key: "여름" },
    { label: "🍂 가을", key: "가을" }, { label: "❄️ 겨울", key: "겨울" },
    { label: "🏠 실내", key: "실내" }, { label: "🌳 야외", key: "야외" },
    { label: "🌿 초급", key: "초급" }, { label: "🌱 중급", key: "중급" },
  ];

  const toggleFilter = (k) => setFilters(prev => {
    const n = new Set(prev);
    n.has(k) ? n.delete(k) : n.add(k);
    return n;
  });

  const filtered = useMemo(() => PLANTS.filter(p => {
    const s = search === "" || p.name.includes(search) || p.meaning.includes(search) || p.latin.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.includes(search));
    const f = [...filters].every(k => {
      if (k === "pet") return p.petSafe;
      if (k === "fav") return favs.has(p.id);
      if (["봄","여름","가을","겨울"].includes(k)) return p.season.includes(k);
      if (k === "실내" || k === "야외") return p.tags.includes(k);
      if (k === "초급" || k === "중급" || k === "고급") return p.care === k;
      return true;
    });
    return s && f;
  }), [search, filters, favs]);

  const toggleFav = (id, e) => { e?.stopPropagation(); setFavs(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; }); };
  const toggleCmp = (p, e) => { e?.stopPropagation(); setCmpList(prev => prev.find(x => x.id === p.id) ? prev.filter(x => x.id !== p.id) : prev.length >= 2 ? prev : [...prev, p]); };

  const sendChat = (text) => {
    const msg = text || chatInput.trim();
    if (!msg) return;
    setChatInput("");
    setChatMsgs(prev => [...prev, { role: "user", text: msg }]);
    setIsTyping(true);
    setTimeout(() => {
      setChatMsgs(prev => [...prev, { role: "bot", text: getBotReply(msg) }]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="fg">
      <style>{css}</style>
      <div className="page-header">
        <div className="pg-tag">Plant Gallery</div>
        <h1 className="pg-title">식물 도감</h1>
        <p className="pg-desc">240여 종의 식물 정보 · 꽃말·재배법·반려동물 안전 정보 · AI 상담봇</p>
      </div>

      <div className="tab-bar" style={{ padding: "0 60px", background: "#fff", borderBottom: "2px solid var(--bd)" }}>
        <button className={`tab-btn${tab === "gallery" ? " on" : ""}`} onClick={() => setTab("gallery")}>🌿 식물 도감</button>
        <button className={`tab-btn${tab === "ai" ? " on" : ""}`} onClick={() => setTab("ai")}>🤖 AI 상담봇</button>
      </div>

      {tab === "gallery" && (
        <div className="main-wrap">
          {/* 사이드바 */}
          <aside className="sidebar">
            <div className="sb-section">
              <div className="sb-title">검색</div>
              <div className="search-wrap">
                <span className="search-icon">🔍</span>
                <input className="search-input" placeholder="식물 이름, 꽃말, 태그..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
            </div>
            <div className="sb-section">
              <div className="sb-title">카테고리 필터</div>
              <div className="filter-chips">
                {FILTER_OPTS.map(f => (
                  <button key={f.key} className={`chip${filters.has(f.key) ? " on" : ""}`} onClick={() => toggleFilter(f.key)}>{f.label}</button>
                ))}
              </div>
            </div>
            <div className="sb-section">
              <div className="sb-title">이번 달 추천 ({curMonth}월)</div>
              <div className="month-rec">
                <div className="month-rec-title">🌱 지금 기르기 좋은 식물</div>
                {monthRec.slice(0, 5).map(p => (
                  <div key={p.id} className="month-plant-row" onClick={() => setSelPlant(p)}>
                    <span style={{ fontSize: 18 }}>{p.emoji}</span>
                    <span>{p.name}</span>
                    <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--ts)" }}>"{p.meaning}"</span>
                  </div>
                ))}
              </div>
            </div>
            {cmpList.length > 0 && (
              <div style={{ background: "var(--gmist)", border: "1px solid var(--gp)", borderRadius: "var(--r-md)", padding: "14px 16px" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--gd)", marginBottom: 10 }}>⚖️ 비교 목록</div>
                {cmpList.map(p => (
                  <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, fontSize: 13 }}>
                    <span>{p.emoji}</span><span>{p.name}</span>
                    <button onClick={() => setCmpList(prev => prev.filter(x => x.id !== p.id))} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "var(--ts)", fontSize: 14 }}>✕</button>
                  </div>
                ))}
                {cmpList.length === 2 && (
                  <button className="cmp-badge" style={{ width: "100%", justifyContent: "center", marginTop: 8 }} onClick={() => setShowCmp(true)}>비교하기 →</button>
                )}
                {cmpList.length < 2 && <div style={{ fontSize: 11, color: "var(--ts)", textAlign: "center", marginTop: 6 }}>1개 더 선택하세요</div>}
              </div>
            )}
          </aside>

          {/* 카드 그리드 */}
          <div className="content-area">
            <div className="toolbar">
              <div className="result-count">총 <strong>{filtered.length}종</strong> 표시 중</div>
              {filters.size > 0 && (
                <button className="chip" style={{ borderColor: "var(--gm)", color: "var(--gm)" }} onClick={() => setFilters(new Set())}>
                  필터 초기화 ✕
                </button>
              )}
            </div>
            {filtered.length === 0 ? (
              <div className="no-results">🌿 검색 결과가 없어요.<br />다른 키워드나 필터를 시도해 보세요.</div>
            ) : (
              <div className="grid">
                {filtered.map(p => (
                  <div key={p.id} className="pcard" onClick={() => setSelPlant(p)}>
                    <div className="pcard-img" style={{ background: `linear-gradient(135deg,${p.color},${p.color}88)` }}>
                      <div className="pcard-emoji">{p.emoji}</div>
                      <span className={`pcard-pet${p.petSafe ? " pet-safe" : " pet-toxic"}`}>{p.petSafe ? "🐾 안전" : "⚠️ 독성"}</span>
                      <button className="pcard-fav" onClick={e => toggleFav(p.id, e)}>{favs.has(p.id) ? "❤️" : "🤍"}</button>
                      <button className={`pcard-cmp${cmpList.find(x => x.id === p.id) ? " on" : ""}`} onClick={e => toggleCmp(p, e)} title="비교 추가">⚖</button>
                    </div>
                    <div className="pcard-body">
                      <div className="pcard-name">{p.name}</div>
                      <div className="pcard-latin">{p.latin}</div>
                      <div className="pcard-meaning"><b>"{p.meaning}"</b></div>
                      <div className="pcard-tags">{p.tags.slice(0, 3).map(t => <span key={t} className="ptag">#{t}</span>)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === "ai" && (
        <div className="ai-panel">
          <div className="ai-header">
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase", color: "rgba(255,255,255,.55)", marginBottom: 6 }}>
              <span className="ai-live" />AI Plant Consultant
            </div>
            <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 26, fontWeight: 700, marginBottom: 6 }}>식물 AI 상담봇</div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,.6)", lineHeight: 1.7 }}>식물 병충해 진단, 관리법, 추천까지 — 무엇이든 물어보세요.</p>
          </div>
          <div className="preset-chips">
            {CHAT_PRESETS.map(q => (
              <button key={q} className="preset-chip" onClick={() => sendChat(q)}>{q}</button>
            ))}
          </div>
          <div className="chat-window" ref={chatRef}>
            {chatMsgs.map((m, i) => (
              <div key={i} className={m.role === "bot" ? "chat-bot-msg" : "chat-user-msg"}>{m.text}</div>
            ))}
            {isTyping && <div className="chat-bot-msg" style={{ opacity: .65 }}>🌿 답변을 작성 중이에요...</div>}
          </div>
          <div className="chat-input-row">
            <input className="chat-input" placeholder="식물에 대해 무엇이든 물어보세요..." value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} />
            <button className="chat-send" onClick={() => sendChat()}>전송 →</button>
          </div>
        </div>
      )}

      {/* 식물 상세 모달 */}
      {selPlant && (
        <div className="modal-overlay" onClick={() => setSelPlant(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="detail-hero" style={{ background: `linear-gradient(135deg,${selPlant.color},${selPlant.color}88)` }}>
              <div className="detail-emoji">{selPlant.emoji}</div>
              <button className="detail-close" onClick={() => setSelPlant(null)}>✕</button>
            </div>
            <div className="detail-body">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
                <div>
                  <div className="detail-name">{selPlant.name}</div>
                  <div className="detail-latin">{selPlant.latin}</div>
                </div>
                <button onClick={e => toggleFav(selPlant.id, e)} style={{ fontSize: 22, background: "none", border: "none", cursor: "pointer" }}>{favs.has(selPlant.id) ? "❤️" : "🤍"}</button>
              </div>
              <div className="detail-meaning">꽃말 — "{selPlant.meaning}"</div>
              <div className="info-grid">
                {[
                  { l: "계절", v: selPlant.season }, { l: "햇빛", v: selPlant.light },
                  { l: "물주기", v: selPlant.water }, { l: "토양", v: selPlant.soil },
                  { l: "관리 난이도", v: selPlant.care }, { l: "반려동물", v: selPlant.petSafe ? "🐾 안전" : "⚠️ 독성" },
                ].map(item => (
                  <div key={item.l} className="info-card">
                    <div className="info-label">{item.l}</div>
                    <div className="info-val">{item.v}</div>
                  </div>
                ))}
              </div>
              {selPlant.companion.length > 0 && (
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gd)", marginBottom: 10, letterSpacing: ".05em" }}>🌿 관상 궁합</div>
                  {selPlant.companion.map(name => {
                    const cp = PLANTS.find(p => p.name === name);
                    if (!cp) return null;
                    return (
                      <div key={name} className="companion-row" onClick={() => setSelPlant(cp)}>
                        <span style={{ fontSize: 24 }}>{cp.emoji}</span>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--gd)" }}>{cp.name}</div>
                          <div style={{ fontSize: 11, color: "var(--ts)" }}>"{cp.meaning}"</div>
                        </div>
                        <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--gl)" }}>궁합 보기 →</span>
                      </div>
                    );
                  })}
                </div>
              )}
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <button onClick={() => { toggleCmp(selPlant, { stopPropagation: () => {} }); setSelPlant(null); }} style={{ flex: 1, padding: "12px", borderRadius: "var(--r-md)", border: "1.5px solid var(--gp)", background: "var(--gmist)", color: "var(--gd)", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                  ⚖️ 비교하기
                </button>
                <button style={{ flex: 1, padding: "12px", borderRadius: "var(--r-md)", border: "none", background: "var(--gd)", color: "#fff", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer" }} onClick={() => { setTab("ai"); setChatInput(selPlant.name + " 관리법 알려줘"); setSelPlant(null); }}>
                  🤖 AI에게 물어보기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 비교 모달 */}
      {showCmp && cmpList.length === 2 && (
        <div className="modal-overlay" onClick={() => setShowCmp(false)}>
          <div className="cmp-modal" onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 22, fontWeight: 700, color: "var(--gd)" }}>⚖️ 식물 비교</div>
            <div className="cmp-grid">
              {cmpList.map(p => (
                <div key={p.id} className="cmp-col">
                  <div className="cmp-col-head" style={{ background: `linear-gradient(135deg,${p.color},${p.color}88)` }}>
                    <div style={{ fontSize: 56 }}>{p.emoji}</div>
                    <div className="cmp-col-name">{p.name}</div>
                    <div style={{ fontSize: 11, color: "var(--ts)", fontStyle: "italic" }}>"{p.meaning}"</div>
                  </div>
                  {[["계절", p.season], ["햇빛", p.light], ["물주기", p.water], ["토양", p.soil], ["관리", p.care], ["반려동물", p.petSafe ? "🐾 안전" : "⚠️ 독성"]].map(([l, v]) => (
                    <div key={l} className="cmp-row"><span className="cmp-label">{l}</span><span className="cmp-val">{v}</span></div>
                  ))}
                </div>
              ))}
            </div>
            <button onClick={() => setShowCmp(false)} style={{ width: "100%", marginTop: 20, padding: "12px", borderRadius: "var(--r-md)", border: "1.5px solid var(--bd)", background: "var(--white)", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 13, cursor: "pointer", color: "var(--tm)" }}>닫기</button>
          </div>
        </div>
      )}
    </div>
  );
}
