import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import FloraHome from './pages/FloraHome'
import FloraGallery from './pages/FloraGallery'
import FloraMarket from './pages/FloraMarket'
import FloraDiaryCalendar from './pages/FloraDiaryCalendar'
import FloraCommunity from './pages/FloraCommunity'
import FloraFestival from './pages/FloraFestival'
import FloraMypage from './pages/FloraMypage'

function App() {
  return (
    <BrowserRouter>
      <nav style={{display:'flex', gap:'16px', padding:'12px 24px', background:'#2d6a4f', color:'white', flexWrap:'wrap'}}>
        <Link to="/" style={{color:'white', textDecoration:'none'}}>🏠 홈</Link>
        <Link to="/gallery" style={{color:'white', textDecoration:'none'}}>🌿 도감</Link>
        <Link to="/market" style={{color:'white', textDecoration:'none'}}>🛒 마켓</Link>
        <Link to="/diary" style={{color:'white', textDecoration:'none'}}>📔 일기</Link>
        <Link to="/community" style={{color:'white', textDecoration:'none'}}>💬 커뮤니티</Link>
        <Link to="/festival" style={{color:'white', textDecoration:'none'}}>🎪 축제</Link>
        <Link to="/mypage" style={{color:'white', textDecoration:'none'}}>👤 마이페이지</Link>
      </nav>
      <Routes>
        <Route path="/" element={<FloraHome />} />
        <Route path="/gallery" element={<FloraGallery />} />
        <Route path="/market" element={<FloraMarket />} />
        <Route path="/diary" element={<FloraDiaryCalendar />} />
        <Route path="/community" element={<FloraCommunity />} />
        <Route path="/festival" element={<FloraFestival />} />
        <Route path="/mypage" element={<FloraMypage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App