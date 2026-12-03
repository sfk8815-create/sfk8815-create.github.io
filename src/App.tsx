import { BrowserRouter, HashRouter, Routes, Route, useParams } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Statement from './components/Statement'
import PitchEngines from './components/PitchEngines'
import Download from './components/Download'
import Features from './components/Features'
import { useHome } from './i18n/useHome'
import Screenshots from './components/Screenshots'
import Vision from './components/Vision'
import CTA from './components/CTA'
import ProductPage from './components/ProductPage'
import ChangelogPage from './components/ChangelogPage'
import HelpPage from './components/HelpPage'

// AcouScope 主页面（默认展示，路由 `/`）
// 叙事：主视觉 → 理念 → 原创 → 工作台 → 音高 → 标准 → 智能 → 细节 → 获取与规格 → 出处 → 结尾
function AcouScopeHome() {
  const h = useHome()
  return (
    <main>
      <Hero />
      <Statement id="product" pillar={h.philosophy} />
      <Statement pillar={h.craft} align="right" />
      <Screenshots />
      <PitchEngines />
      <Statement pillar={h.standards} />
      <Statement pillar={h.intelligence} align="right" />
      <Features />
      <Download />
      <Vision />
      <CTA />
    </main>
  )
}

// 从路由参数取 slug 并渲染对应产品详情
function ProductRoute() {
  const { slug } = useParams()
  return <ProductPage slug={slug as string} />
}

export default function App() {
  // 折衷：Vercel 用 BrowserRouter（URL 干净，Vercel 有 SPA 重写）；GitHub Pages 用 HashRouter（防刷新 404）
  const Router = import.meta.env.VERCEL ? BrowserRouter : HashRouter
  return (
    <Router>
      <div className="min-h-screen overflow-x-hidden bg-ink text-textured">
        <Nav />
        <Routes>
          <Route path="/" element={<AcouScopeHome />} />
          <Route path="/products/:slug" element={<ProductRoute />} />
          <Route path="/changelog" element={<ChangelogPage />} />
          <Route path="/help" element={<HelpPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}
