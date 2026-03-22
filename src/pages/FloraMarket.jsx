import { useState, useMemo } from "react";

const PRODUCTS = {
  farm: [
    { id:1, emoji:"🌱", name:"몬스테라 소형 화분", seller:"초록농원", price:12000, orig:15000, badge:"sale", bl:"20%↓", stars:4.8, rev:124, type:"normal" },
    { id:2, emoji:"🪴", name:"스투키 세트 2주", seller:"자연이네", price:8500, orig:null, badge:"new", bl:"신상", stars:4.6, rev:38, type:"normal" },
    { id:3, emoji:"🌻", name:"해바라기 씨앗 50립", seller:"경기화훼농장", price:2900, orig:4500, badge:"local", bl:"농가직송", stars:4.9, rev:201, type:"normal" },
    { id:4, emoji:"🌷", name:"튤립 구근 10구", seller:"봄봄플라워", price:6800, orig:null, badge:"new", bl:"신상", stars:4.7, rev:55, type:"normal" },
    { id:5, emoji:"🪣", name:"원예삽 세트 3종", seller:"가든도구샵", price:13500, orig:18000, badge:"sale", bl:"25%↓", stars:4.5, rev:89, type:"normal" },
    { id:6, emoji:"🌿", name:"허브 씨앗 키트", seller:"힐링가든", price:9900, orig:null, badge:"local", bl:"농가직송", stars:4.8, rev:167, type:"normal" },
    { id:7, emoji:"🌹", name:"장미 모종 공동구매", seller:"장미농장", price:3500, orig:7000, badge:"group", bl:"공동구매", stars:4.9, rev:12, type:"group", cur:23, tgt:30 },
    { id:8, emoji:"🌺", name:"수국 모종 공동구매", seller:"꽃향기농원", price:4200, orig:8400, badge:"group", bl:"공동구매", stars:4.7, rev:8, type:"group", cur:15, tgt:20 },
  ],
  fresh: [
    { id:10, emoji:"🌸", name:"벚꽃 부케 (오늘의 탄생화)", seller:"플로라 제휴", price:38000, orig:null, badge:"today", bl:"TODAY", stars:4.9, rev:44, delivery:"당일배달" },
    { id:11, emoji:"🪴", name:"벚꽃 미니 화분", seller:"초록농원", price:22000, orig:null, badge:"pot", bl:"화분", stars:4.7, rev:29, delivery:"1-2일" },
    { id:12, emoji:"🌹", name:"장미 24송이 부케", seller:"봄봄플라워", price:55000, orig:null, badge:"popular", bl:"인기", stars:4.8, rev:88, delivery:"당일배달" },
    { id:13, emoji:"🌷", name:"튤립 혼합 12송이", seller:"플로라 제휴", price:28000, orig:34000, badge:"sale", bl:"봄특가", stars:4.7, rev:63, delivery:"당일배달" },
    { id:14, emoji:"🪻", name:"라벤더 화분 세트", seller:"힐링가든", price:19000, orig:null, badge:"herb", bl:"허브", stars:4.8, rev:52, delivery:"1-2일" },
    { id:15, emoji:"🌻", name:"해바라기 5송이", seller:"경기화훼농장", price:18000, orig:null, badge:"bright", bl:"밝음", stars:4.6, rev:41, delivery:"당일배달" },
  ],
  goods: [
    { id:20, emoji:"📱", name:"벚꽃 폰케이스", seller:"플로라굿즈", price:18900, orig:null, badge:"new", bl:"신상", cat:"폰케이스", custom:true },
    { id:21, emoji:"💌", name:"탄생화 엽서 세트 12장", seller:"플로라굿즈", price:9900, orig:null, badge:"best", bl:"베스트", cat:"엽서", custom:false },
    { id:22, emoji:"🕯️", name:"벚꽃 룸 디퓨저", seller:"향기마을", price:24900, orig:null, badge:"popular", bl:"인기", cat:"디퓨저", custom:false },
    { id:23, emoji:"✏️", name:"커스텀 폰케이스", seller:"플로라굿즈", price:24900, orig:null, badge:"custom", bl:"커스텀", cat:"커스텀", custom:true },
    { id:24, emoji:"🖊️", name:"커스텀 엽서 제작", seller:"플로라굿즈", price:14900, orig:null, badge:"custom", bl:"커스텀", cat:"커스텀", custom:true },
    { id:25, emoji:"🧴", name:"라벤더 핸드크림", seller:"힐링가든", price:12000, orig:15000, badge:"sale", bl:"20%↓", cat:"디퓨저", custom:false },
  ],
};

const SUB_PLANS = [
  { id:"basic", name:"베이직", price:19900, features:["탄생화 생화 1다발 (5~7송이)","꽃말 카드 동봉","무료 배송"], isPop:false },
  { id:"premium", name:"프리미엄", price:34900, features:["탄생화 생화 1다발 (10송이+)","탄생화 미니 화분","일러스트 엽서","손편지","무료 배송"], isPop:true },
  { id:"family", name:"패밀리", price:59900, features:["가족 3명 탄생화 각 1다발","탄생화 엽서 3장","가족 탄생일 자동 관리","전용 패키지 박스","무료 배송"], isPop:false },
];

const BADGE_COLORS = {
  sale:"#ffe4e4,#c03030", new:"#e8f8e4,#2a7a20", local:"#fff8e0,#a07010",
  group:"#ece8fd,#5028b0", today:"#fde8f0,#b02060", popular:"#ece8fd,#5028b0",
  pot:"#e8f8e4,#2a7a20", herb:"#e8eefb,#2a3a90", bright:"#fffbe0,#a08010",
  best:"#ece8fd,#5028b0", custom:"#fef3e0,#906010",
};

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
.mkt{min-height:100vh;background:var(--beige);font-family:'Noto Sans KR',sans-serif;color:var(--td)}
.page-header{background:linear-gradient(150deg,var(--gmist) 0%,var(--beige) 60%);padding:56px 60px 20px;border-bottom:1px solid var(--bd)}
.pg-tag{font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--gl);margin-bottom:8px}
.pg-title{font-family:'Noto Serif KR',serif;font-size:38px;font-weight:700;color:var(--gd);margin-bottom:8px;letter-spacing:-.02em}
.pg-desc{font-size:14px;color:var(--ts);line-height:1.7}
.tab-bar{display:flex;align-items:center;background:var(--white);border-bottom:2px solid var(--bd);padding:0 60px;position:sticky;top:0;z-index:100;overflow-x:auto}
.tab-btn{padding:16px 22px;border:none;background:none;font-family:'Noto Sans KR',sans-serif;font-size:14px;font-weight:500;cursor:pointer;color:var(--ts);border-bottom:2.5px solid transparent;margin-bottom:-2px;transition:all .18s;white-space:nowrap}
.tab-btn.on{color:var(--gd);border-bottom-color:var(--gd)}
.cart-nav-btn{position:relative;padding:8px 18px;border-radius:20px;border:1.5px solid var(--bd);background:var(--white);cursor:pointer;font-size:13px;font-family:'Noto Sans KR',sans-serif;color:var(--tm);transition:all .16s;display:flex;align-items:center;gap:6px;margin-left:auto;white-space:nowrap;flex-shrink:0}
.cart-nav-btn:hover{border-color:var(--gl);background:var(--gmist);color:var(--gd)}
.cart-badge{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;border-radius:9px;background:#d03030;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 3px}
.section{padding:44px 60px}
.filter-row{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:22px}
.chip{padding:7px 14px;border-radius:20px;border:1.5px solid var(--bd);background:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:12px;color:var(--tm);cursor:pointer;transition:all .16s}
.chip:hover,.chip.on{border-color:var(--gm);background:var(--gm);color:var(--white)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:16px}
.grid-lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}
.mcard{background:var(--white);border-radius:var(--r-lg);overflow:hidden;border:1px solid var(--bd);cursor:pointer;transition:all .22s;box-shadow:var(--sh-sm)}
.mcard:hover{transform:translateY(-3px);box-shadow:var(--sh-md)}
.mcard-img{height:130px;display:flex;align-items:center;justify-content:center;font-size:52px;position:relative}
.mbadge{position:absolute;top:8px;left:8px;font-size:10px;padding:3px 9px;border-radius:8px;font-weight:700}
.mcard-body{padding:14px}
.mcard-seller{font-size:11px;color:var(--ts);margin-bottom:3px;display:flex;align-items:center;justify-content:space-between}
.mcard-name{font-size:13px;font-weight:500;margin-bottom:4px}
.mcard-price{font-size:16px;font-weight:700;color:var(--gd)}
.mcard-orig{font-size:11px;color:var(--ts);text-decoration:line-through;margin-left:5px}
.mcard-stars{font-size:11px;color:#d0a020;margin-top:3px}
.mcard-delivery{font-size:10px;padding:3px 8px;border-radius:8px;font-weight:600;margin-top:5px;display:inline-block}
.delivery-today{background:#ffe4f0;color:#b02060}
.delivery-1{background:var(--gmist);color:var(--gm)}
.group-progress{margin-top:8px;background:#f0ecfd;border-radius:8px;padding:8px 10px}
.gpbar{height:4px;background:#d8d0f0;border-radius:2px;margin-bottom:4px}
.gpfill{height:100%;border-radius:2px;background:linear-gradient(90deg,#8b5cf6,#6d28d9)}
.gplabel{font-size:10px;color:#5028b0;font-weight:600}
.cart-btn{width:100%;padding:9px;border-radius:9px;border:none;background:var(--gd);color:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:12px;font-weight:600;cursor:pointer;margin-top:8px;transition:background .16s}
.cart-btn:hover{background:var(--gm)}
.delivery-banner{background:var(--gmist);border:1px solid var(--gp);border-radius:var(--r-md);padding:14px 20px;display:flex;align-items:center;gap:12px;margin-bottom:24px;font-size:13px;color:var(--gd)}
.sub-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:36px}
.sub-plan{border-radius:var(--r-xl);border:2px solid var(--bd);background:var(--white);padding:28px;cursor:pointer;transition:all .22s;position:relative}
.sub-plan:hover{border-color:var(--gl);box-shadow:var(--sh-md)}
.sub-plan.on{border-color:var(--gd);box-shadow:0 8px 32px rgba(30,77,15,.18)}
.sub-plan.pop{background:linear-gradient(135deg,var(--gd),#3a7020);border-color:var(--gd)}
.pop-badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#d04040;color:var(--white);font-size:11px;font-weight:700;padding:4px 14px;border-radius:20px;white-space:nowrap}
.plan-name{font-family:'Noto Serif KR',serif;font-size:20px;font-weight:700;margin-bottom:6px}
.plan-price{font-size:26px;font-weight:700;font-family:'Noto Serif KR',serif;margin-bottom:18px}
.plan-feature{display:flex;align-items:flex-start;gap:8px;margin-bottom:7px;font-size:13px;line-height:1.5}
.plan-check{color:var(--gl);font-weight:700;flex-shrink:0}
.sub-start-btn{width:100%;padding:14px;border-radius:var(--r-md);border:none;background:var(--gd);color:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:all .2s;margin-top:20px}
.sub-start-btn:hover{background:var(--gm)}
.sub-start-btn:disabled{background:var(--bd);color:var(--ts);cursor:not-allowed}
.anniversary-card{background:var(--white);border:1px solid var(--bd);border-radius:var(--r-lg);padding:24px;margin-top:28px}
.anni-title{font-family:'Noto Serif KR',serif;font-size:18px;font-weight:700;color:var(--gd);margin-bottom:16px}
.anni-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.anni-slot{background:var(--beige);border-radius:var(--r-md);padding:14px;cursor:pointer;border:1.5px solid var(--bd);transition:all .16s}
.anni-slot:hover{border-color:var(--gl);background:var(--gmist)}
.anni-slot-label{font-size:11px;color:var(--ts);margin-bottom:4px}
.anni-slot-name{font-size:13px;font-weight:600;color:var(--gd)}
.anni-flower{font-size:11px;color:var(--gm);margin-top:4px}
.toast{position:fixed;bottom:28px;right:28px;background:var(--gd);color:var(--white);padding:13px 20px;border-radius:16px;font-size:13px;font-weight:600;z-index:999;box-shadow:0 8px 28px rgba(30,77,15,.35);animation:su .28s ease}
@keyframes su{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:500;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px)}
.modal-box{background:var(--white);border-radius:var(--r-xl);padding:36px;max-width:440px;width:100%;box-shadow:0 24px 80px rgba(0,0,0,.18)}
/* ─── 장바구니 ─── */
.cart-page{max-width:960px;margin:0 auto;padding:40px 60px}
.back-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 18px;border-radius:22px;border:1.5px solid var(--bd);background:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:13px;color:var(--tm);cursor:pointer;margin-bottom:28px;transition:all .16s}
.back-btn:hover{border-color:var(--gl);background:var(--gmist);color:var(--gd)}
.cart-layout{display:grid;grid-template-columns:1fr 300px;gap:24px;align-items:start}
.cart-list{background:var(--white);border-radius:var(--r-lg);border:1px solid var(--bd);overflow:hidden;box-shadow:var(--sh-sm)}
.cart-list-header{padding:18px 22px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}
.cart-list-title{font-family:'Noto Serif KR',serif;font-size:18px;font-weight:700;color:var(--gd)}
.cart-item{display:flex;align-items:center;gap:16px;padding:18px 22px;border-bottom:1px solid var(--beige);transition:background .14s}
.cart-item:last-child{border-bottom:none}
.cart-item:hover{background:var(--beige)}
.cart-emoji-box{width:64px;height:64px;border-radius:var(--r-md);background:linear-gradient(135deg,var(--gmist),var(--beige));display:flex;align-items:center;justify-content:center;font-size:32px;flex-shrink:0}
.cart-item-info{flex:1;min-width:0}
.cart-item-seller{font-size:11px;color:var(--ts);margin-bottom:3px}
.cart-item-name{font-size:14px;font-weight:600;color:var(--td);margin-bottom:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cart-item-unit{font-size:11px;color:var(--ts)}
.cart-item-price{font-size:16px;font-weight:700;color:var(--gd);margin-top:2px}
.qty-ctrl{display:flex;align-items:center;border:1.5px solid var(--bd);border-radius:22px;overflow:hidden;flex-shrink:0}
.qty-btn{width:34px;height:34px;border:none;background:var(--beige);cursor:pointer;font-size:18px;font-weight:400;color:var(--tm);transition:background .14s;display:flex;align-items:center;justify-content:center}
.qty-btn:hover{background:var(--gmist);color:var(--gd)}
.qty-num{width:36px;text-align:center;font-size:14px;font-weight:700;color:var(--td);background:var(--white)}
.del-btn{width:30px;height:30px;border-radius:50%;border:none;background:var(--beige);cursor:pointer;color:var(--ts);font-size:14px;display:flex;align-items:center;justify-content:center;transition:all .14s;flex-shrink:0}
.del-btn:hover{background:#ffe4e4;color:#c03030}
.order-summary{background:var(--white);border-radius:var(--r-lg);border:1px solid var(--bd);padding:24px;position:sticky;top:80px;box-shadow:var(--sh-sm)}
.summary-title{font-family:'Noto Serif KR',serif;font-size:17px;font-weight:700;color:var(--gd);margin-bottom:18px}
.s-row{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--beige);font-size:13px}
.s-label{color:var(--ts)}
.s-val{font-weight:600}
.s-total{display:flex;justify-content:space-between;padding:16px 0 12px;border-top:2px solid var(--gd);margin-top:8px}
.s-total-label{font-size:15px;font-weight:700;color:var(--gd)}
.s-total-val{font-family:'Noto Serif KR',serif;font-size:22px;font-weight:700;color:var(--gd)}
.pay-btn{width:100%;padding:15px;border-radius:var(--r-md);border:none;background:var(--gd);color:var(--white);font-family:'Noto Sans KR',sans-serif;font-size:15px;font-weight:700;cursor:pointer;transition:all .2s;margin-top:6px}
.pay-btn:hover{background:var(--gm);transform:translateY(-1px)}
.pay-btn:disabled{background:var(--bd);color:var(--ts);cursor:not-allowed;transform:none}
.coupon-row{display:flex;gap:8px;margin:14px 0}
.coupon-input{flex:1;padding:10px 14px;border-radius:var(--r-md);border:1.5px solid var(--bd);font-family:'Noto Sans KR',sans-serif;font-size:13px;outline:none;background:var(--beige);color:var(--td)}
.coupon-input:focus{border-color:var(--gm);background:var(--white)}
.coupon-apply{padding:10px 16px;border-radius:var(--r-md);border:1.5px solid var(--gm);background:var(--gmist);color:var(--gd);font-family:'Noto Sans KR',sans-serif;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .16s}
.coupon-apply:hover{background:var(--gm);color:var(--white)}
.empty-cart{text-align:center;padding:80px 20px;color:var(--ts)}
@media(max-width:900px){
  .page-header,.section,.cart-page{padding-left:20px;padding-right:20px}
  .tab-bar{padding:0 16px}
  .sub-plans{grid-template-columns:1fr}
  .anni-grid{grid-template-columns:1fr 1fr}
  .grid,.grid-lg{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}
  .cart-layout{grid-template-columns:1fr}
}
`;

export default function FloraMarket() {
  const [tab, setTab] = useState("farm");
  const [view, setView] = useState("shop"); // "shop" | "cart" | "done"
  const [farmFilter, setFarmFilter] = useState("전체");
  const [goodsCat, setGoodsCat] = useState("전체");
  const [selPlan, setSelPlan] = useState(null);
  const [cartItems, setCartItems] = useState({});
  const [toast, setToast] = useState(null);
  const [showSubModal, setShowSubModal] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);

  const cartCount = useMemo(() =>
    Object.values(cartItems).reduce((s, v) => s + v.qty, 0), [cartItems]);
  const cartTotal = useMemo(() =>
    Object.values(cartItems).reduce((s, v) => s + v.item.price * v.qty, 0), [cartItems]);
  const deliveryFee = cartTotal > 0 && cartTotal < 50000 ? 3000 : 0;
  const discountAmt = Math.round(cartTotal * couponDiscount);
  const finalTotal = cartTotal + deliveryFee - discountAmt;

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const addCart = (item) => {
    setCartItems(prev => ({
      ...prev,
      [item.id]: { item, qty: (prev[item.id]?.qty || 0) + 1 },
    }));
    showToast(`🛒 ${item.name} 담았어요!`);
  };

  const changeQty = (id, delta) => {
    setCartItems(prev => {
      const cur = prev[id];
      if (!cur) return prev;
      const nq = cur.qty + delta;
      if (nq <= 0) { const n = { ...prev }; delete n[id]; return n; }
      return { ...prev, [id]: { ...cur, qty: nq } };
    });
  };

  const removeItem = (id) => setCartItems(prev => { const n = { ...prev }; delete n[id]; return n; });

  const applyCoupon = () => {
    const c = couponCode.trim().toUpperCase();
    if (c === "FLORA5") { setCouponDiscount(0.05); showToast("🎫 5% 할인 쿠폰 적용!"); }
    else if (c === "FLORA10") { setCouponDiscount(0.1); showToast("🎫 10% 할인 쿠폰 적용!"); }
    else showToast("❌ 유효하지 않은 쿠폰이에요.");
  };

  const getBadgeStyle = (badge) => {
    const [bg, color] = (BADGE_COLORS[badge] || "#f0f0f0,#404040").split(",");
    return { background: bg, color };
  };

  const farmFiltered = useMemo(() => {
    if (farmFilter === "전체") return PRODUCTS.farm;
    if (farmFilter === "공동구매") return PRODUCTS.farm.filter(p => p.type === "group");
    if (farmFilter === "농가직송") return PRODUCTS.farm.filter(p => p.badge === "local");
    if (farmFilter === "씨앗") return PRODUCTS.farm.filter(p => p.name.includes("씨앗"));
    if (farmFilter === "모종") return PRODUCTS.farm.filter(p => p.name.includes("모종") || p.name.includes("화분"));
    if (farmFilter === "도구") return PRODUCTS.farm.filter(p => p.name.includes("삽") || p.name.includes("도구"));
    return PRODUCTS.farm;
  }, [farmFilter]);

  const goodsFiltered = useMemo(() =>
    goodsCat === "전체" ? PRODUCTS.goods : PRODUCTS.goods.filter(g => g.cat === goodsCat),
    [goodsCat]);

  const renderCard = (item, showDelivery = false) => (
    <div key={item.id} className="mcard">
      <div className="mcard-img" style={{ background: "linear-gradient(135deg,var(--gmist),var(--beige))" }}>
        <span>{item.emoji}</span>
        <span className="mbadge" style={getBadgeStyle(item.badge)}>{item.bl}</span>
      </div>
      <div className="mcard-body">
        <div className="mcard-seller">
          <span>🏪 {item.seller}</span>
          {item.stars && <span style={{ color: "#d0a020" }}>★ {item.stars}</span>}
        </div>
        <div className="mcard-name">{item.name}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
          <span className="mcard-price">{item.price.toLocaleString()}원</span>
          {item.orig && <span className="mcard-orig">{item.orig.toLocaleString()}원</span>}
        </div>
        {item.rev && <div className="mcard-stars">{"★".repeat(Math.floor(item.stars || 4))} ({item.rev})</div>}
        {showDelivery && item.delivery && (
          <span className={`mcard-delivery${item.delivery === "당일배달" ? " delivery-today" : " delivery-1"}`}>
            🚚 {item.delivery}
          </span>
        )}
        {item.type === "group" && (
          <div className="group-progress">
            <div className="gpbar">
              <div className="gpfill" style={{ width: `${Math.round((item.cur / item.tgt) * 100)}%` }} />
            </div>
            <div className="gplabel">👥 {item.cur}/{item.tgt}명 참여 중</div>
          </div>
        )}
        <button className="cart-btn" onClick={() => addCart(item)}>🛒 장바구니 담기</button>
      </div>
    </div>
  );

  /* ── 장바구니 뷰 ── */
  if (view === "cart") {
    const items = Object.values(cartItems);
    return (
      <div className="mkt">
        <style>{css}</style>
        <div className="page-header">
          <div className="pg-tag">Market</div>
          <h1 className="pg-title">장바구니</h1>
        </div>
        <div className="cart-page">
          <button className="back-btn" onClick={() => setView("shop")}>← 쇼핑 계속하기</button>

          {items.length === 0 ? (
            <div className="empty-cart">
              <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
              <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 22, color: "var(--gd)", marginBottom: 8 }}>장바구니가 비어있어요</div>
              <div style={{ fontSize: 13, color: "var(--ts)", marginBottom: 24 }}>마음에 드는 상품을 담아보세요!</div>
              <button className="cart-btn" style={{ width: "auto", padding: "12px 32px", borderRadius: 24, fontSize: 14 }} onClick={() => setView("shop")}>
                쇼핑하러 가기 →
              </button>
            </div>
          ) : (
            <div className="cart-layout">
              <div>
                <div className="cart-list">
                  <div className="cart-list-header">
                    <span className="cart-list-title">담은 상품 {items.length}개</span>
                    <button onClick={() => setCartItems({})} style={{ fontSize: 12, color: "var(--ts)", background: "none", border: "none", cursor: "pointer", fontFamily: "'Noto Sans KR',sans-serif" }}>
                      전체 삭제
                    </button>
                  </div>
                  {items.map(({ item, qty }) => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-emoji-box">{item.emoji}</div>
                      <div className="cart-item-info">
                        <div className="cart-item-seller">🏪 {item.seller}</div>
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-unit">개당 {item.price.toLocaleString()}원</div>
                        <div className="cart-item-price">{(item.price * qty).toLocaleString()}원</div>
                      </div>
                      <div className="qty-ctrl">
                        <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
                        <span className="qty-num">{qty}</span>
                        <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>+</button>
                      </div>
                      <button className="del-btn" onClick={() => removeItem(item.id)} title="삭제">✕</button>
                    </div>
                  ))}
                </div>

                {/* 쿠폰 */}
                <div style={{ background: "var(--white)", borderRadius: "var(--r-lg)", border: "1px solid var(--bd)", padding: "20px 22px", marginTop: 14 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--gd)", marginBottom: 10 }}>🎫 쿠폰 코드 입력</div>
                  <div className="coupon-row">
                    <input className="coupon-input" placeholder="쿠폰 코드 (FLORA5, FLORA10)" value={couponCode} onChange={e => setCouponCode(e.target.value)} onKeyDown={e => e.key === "Enter" && applyCoupon()} />
                    <button className="coupon-apply" onClick={applyCoupon}>적용</button>
                  </div>
                  {couponDiscount > 0 && (
                    <div style={{ fontSize: 12, color: "var(--gm)", fontWeight: 600 }}>
                      ✅ {(couponDiscount * 100).toFixed(0)}% 할인 적용 중 — {discountAmt.toLocaleString()}원 절약
                    </div>
                  )}
                  <div style={{ fontSize: 11, color: "var(--ts)", marginTop: 6 }}>포인트 미션 완료 시 쿠폰이 자동 발급돼요</div>
                </div>
              </div>

              {/* 주문 요약 */}
              <div className="order-summary">
                <div className="summary-title">주문 요약</div>
                <div className="s-row">
                  <span className="s-label">상품 금액</span>
                  <span className="s-val">{cartTotal.toLocaleString()}원</span>
                </div>
                <div className="s-row">
                  <span className="s-label">배송비</span>
                  <span className="s-val" style={{ color: deliveryFee === 0 ? "var(--gm)" : undefined }}>
                    {deliveryFee === 0 ? "무료 🎉" : `${deliveryFee.toLocaleString()}원`}
                  </span>
                </div>
                {couponDiscount > 0 && (
                  <div className="s-row">
                    <span className="s-label">쿠폰 할인</span>
                    <span className="s-val" style={{ color: "#c03030" }}>−{discountAmt.toLocaleString()}원</span>
                  </div>
                )}
                {deliveryFee > 0 && (
                  <div style={{ fontSize: 11, color: "var(--ts)", padding: "6px 0", borderBottom: "1px solid var(--beige)" }}>
                    {(50000 - cartTotal).toLocaleString()}원 더 담으면 무료 배송!
                  </div>
                )}
                <div className="s-total">
                  <span className="s-total-label">최종 결제금액</span>
                  <span className="s-total-val">{finalTotal.toLocaleString()}원</span>
                </div>
                <button className="pay-btn" onClick={() => { setCartItems({}); setCouponDiscount(0); setCouponCode(""); setView("done"); }}>
                  결제하기 ({finalTotal.toLocaleString()}원) →
                </button>
                <div style={{ marginTop: 14, fontSize: 11, color: "var(--ts)", textAlign: "center", lineHeight: 1.8 }}>
                  카카오페이 · 네이버페이<br />신용카드 · 계좌이체
                </div>
              </div>
            </div>
          )}
        </div>
        {toast && <div className="toast">{toast}</div>}
      </div>
    );
  }

  /* ── 주문 완료 뷰 ── */
  if (view === "done") {
    return (
      <div className="mkt">
        <style>{css}</style>
        <div style={{ maxWidth: 520, margin: "80px auto", padding: "0 24px", textAlign: "center" }}>
          <div style={{ fontSize: 80, marginBottom: 20 }}>🌸</div>
          <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 28, fontWeight: 700, color: "var(--gd)", marginBottom: 12 }}>주문 완료!</div>
          <div style={{ fontSize: 14, color: "var(--ts)", lineHeight: 1.9, marginBottom: 32 }}>
            주문하신 상품이 곧 출발해요.<br />배송 현황은 마이페이지에서 확인하실 수 있어요.
          </div>
          <div style={{ background: "var(--gmist)", border: "1px solid var(--gp)", borderRadius: "var(--r-lg)", padding: "20px 28px", marginBottom: 32, fontSize: 13, color: "var(--gm)", lineHeight: 2, textAlign: "left" }}>
            ✓ 주문 확인 이메일이 발송됩니다<br />
            ✓ 당일 배달 상품은 오늘 중 출발<br />
            ✓ 일반 배달은 1~3 영업일 이내 도착<br />
            ✓ 구매 완료 포인트 +50P 적립
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button
              style={{ padding: "13px 28px", borderRadius: 24, border: "none", background: "var(--gd)", color: "#fff", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 14, fontWeight: 700, cursor: "pointer" }}
              onClick={() => { setView("shop"); setTab("farm"); }}
            >
              쇼핑 계속하기
            </button>
            <button
              style={{ padding: "13px 28px", borderRadius: 24, border: "1.5px solid var(--bd)", background: "var(--white)", color: "var(--tm)", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 14, cursor: "pointer" }}
              onClick={() => showToast("📦 마이페이지 → 주문 내역으로 이동합니다")}
            >
              주문 내역 확인
            </button>
          </div>
        </div>
        {toast && <div className="toast">{toast}</div>}
      </div>
    );
  }

  /* ── 쇼핑 메인 뷰 ── */
  return (
    <div className="mkt">
      <style>{css}</style>

      <div className="page-header">
        <div className="pg-tag">Market</div>
        <h1 className="pg-title">플로라 마켓</h1>
        <p className="pg-desc">농가 직거래 · 공동구매 · 생화 배달 · 정기구독 · 굿즈샵</p>
      </div>

      <div className="tab-bar">
        {[
          { id: "farm", label: "🏪 농가 마켓" },
          { id: "fresh", label: "🌸 생화·화분" },
          { id: "sub", label: "📦 정기구독" },
          { id: "goods", label: "🎁 굿즈샵" },
        ].map(t => (
          <button key={t.id} className={`tab-btn${tab === t.id ? " on" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
        <button className="cart-nav-btn" onClick={() => setView("cart")}>
          🛒 장바구니
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>

      {tab === "farm" && (
        <div className="section">
          <div className="filter-row">
            {["전체", "씨앗", "모종", "도구", "공동구매", "농가직송"].map(f => (
              <button key={f} className={`chip${farmFilter === f ? " on" : ""}`} onClick={() => setFarmFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="grid">{farmFiltered.map(item => renderCard(item))}</div>
        </div>
      )}

      {tab === "fresh" && (
        <div className="section">
          <div className="delivery-banner">
            <span style={{ fontSize: 20 }}>🚚</span>
            <span>오후 2시 이전 주문 시 <strong>당일 배달</strong> 가능 · 제휴 꽃집 32곳 연동</span>
          </div>
          <div className="grid-lg">{PRODUCTS.fresh.map(item => renderCard(item, true))}</div>
        </div>
      )}

      {tab === "sub" && (
        <div className="section">
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div className="pg-tag" style={{ marginBottom: 6 }}>정기구독</div>
            <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 26, fontWeight: 700, color: "var(--gd)", marginBottom: 10 }}>매달 가족의 탄생화를 집으로</div>
            <p style={{ fontSize: 14, color: "var(--ts)", lineHeight: 1.8 }}>구독 등록 시 가족 탄생일을 입력하면, 매달 탄생화를 자동으로 배송해드려요.</p>
          </div>
          <div className="sub-plans">
            {SUB_PLANS.map(plan => (
              <div key={plan.id} className={`sub-plan${plan.isPop ? " pop" : ""}${selPlan === plan.id ? " on" : ""}`} onClick={() => setSelPlan(plan.id)}>
                {plan.isPop && <div className="pop-badge">⭐ 인기</div>}
                <div className="plan-name" style={{ color: plan.isPop ? "#fff" : "var(--gd)" }}>{plan.name}</div>
                <div className="plan-price" style={{ color: plan.isPop ? "#c8f0a0" : "var(--gd)" }}>
                  {plan.price.toLocaleString()}원<span style={{ fontSize: 13, fontWeight: 400, color: plan.isPop ? "rgba(255,255,255,.55)" : "var(--ts)" }}>/월</span>
                </div>
                {plan.features.map((f, i) => (
                  <div key={i} className="plan-feature" style={{ color: plan.isPop ? "rgba(255,255,255,.85)" : "var(--tm)" }}>
                    <span className="plan-check" style={{ color: plan.isPop ? "#a0f060" : "var(--gl)" }}>✓</span>{f}
                  </div>
                ))}
                <div style={{ marginTop: 14, padding: "10px", borderRadius: "var(--r-md)", textAlign: "center", fontWeight: 600, fontSize: 13, background: selPlan === plan.id ? "var(--gl)" : plan.isPop ? "rgba(255,255,255,.18)" : "var(--gmist)", color: selPlan === plan.id || plan.isPop ? "#fff" : "var(--gd)" }}>
                  {selPlan === plan.id ? "✅ 선택됨" : "이 플랜 선택"}
                </div>
              </div>
            ))}
          </div>
          <div className="anniversary-card">
            <div className="anni-title">👨‍👩‍👧 가족 탄생일 등록</div>
            <div className="anni-grid">
              {["나", "배우자/파트너", "자녀"].map((label, i) => (
                <div key={i} className="anni-slot" onClick={() => showToast(`📅 ${label}의 생년월일을 등록해요!`)}>
                  <div className="anni-slot-label">{label}</div>
                  <div className="anni-slot-name">{label}</div>
                  <div className="anni-flower">{["탄생화: 벚꽃 🌸", "탄생화: 장미 🌹", "탄생화: 튤립 🌷"][i]}</div>
                </div>
              ))}
            </div>
          </div>
          <button className="sub-start-btn" disabled={!selPlan} style={{ marginTop: 28 }} onClick={() => selPlan && setShowSubModal(true)}>
            {selPlan ? `${SUB_PLANS.find(p => p.id === selPlan)?.name} 플랜 구독 시작 →` : "플랜을 선택해 주세요"}
          </button>
        </div>
      )}

      {tab === "goods" && (
        <div className="section">
          <div className="filter-row">
            {["전체", "폰케이스", "엽서", "디퓨저", "커스텀"].map(f => (
              <button key={f} className={`chip${goodsCat === f ? " on" : ""}`} onClick={() => setGoodsCat(f)}>{f}</button>
            ))}
          </div>
          <div className="grid">
            {goodsFiltered.map(item => (
              <div key={item.id} className="mcard">
                <div className="mcard-img" style={{ background: "linear-gradient(135deg,var(--gmist),var(--beige))" }}>
                  <span>{item.emoji}</span>
                  <span className="mbadge" style={getBadgeStyle(item.badge)}>{item.bl}</span>
                  {item.custom && <span style={{ position: "absolute", top: 8, right: 8, fontSize: 9, padding: "3px 7px", borderRadius: 7, background: "rgba(255,255,255,.9)", color: "var(--brown)", fontWeight: 600 }}>커스텀</span>}
                </div>
                <div className="mcard-body">
                  <div className="mcard-seller"><span>{item.cat}</span></div>
                  <div className="mcard-name">{item.name}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                    <span className="mcard-price">{item.price.toLocaleString()}원</span>
                    {item.orig && <span className="mcard-orig">{item.orig.toLocaleString()}원</span>}
                  </div>
                  <button className="cart-btn" onClick={() => addCart(item)}>🛒 담기</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showSubModal && (
        <div className="modal-overlay" onClick={() => setShowSubModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: "center", marginBottom: 22 }}>
              <div style={{ fontSize: 52, marginBottom: 12 }}>🌸</div>
              <div style={{ fontFamily: "'Noto Serif KR',serif", fontSize: 22, fontWeight: 700, color: "var(--gd)", marginBottom: 8 }}>구독 신청 완료!</div>
              <div style={{ fontSize: 13, color: "var(--ts)", lineHeight: 1.8 }}>
                <strong>{SUB_PLANS.find(p => p.id === selPlan)?.name}</strong> 플랜으로 시작돼요.<br />다음 달부터 탄생화가 배달됩니다 🎁
              </div>
            </div>
            <div style={{ background: "var(--gmist)", borderRadius: "var(--r-md)", padding: "14px 18px", marginBottom: 20, fontSize: 12, color: "var(--gm)", lineHeight: 1.9 }}>
              ✓ 첫 배송: 다음 달 중 예정<br />✓ 배송 전날 알림 발송<br />✓ 마이페이지에서 언제든 해지 가능
            </div>
            <button style={{ width: "100%", padding: "13px", borderRadius: "var(--r-md)", border: "none", background: "var(--gd)", color: "#fff", fontFamily: "'Noto Sans KR',sans-serif", fontSize: 14, fontWeight: 700, cursor: "pointer" }} onClick={() => { setShowSubModal(false); showToast("🌸 구독이 시작됐어요!"); }}>확인</button>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
