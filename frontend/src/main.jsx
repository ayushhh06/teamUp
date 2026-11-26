import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes } from 'react-router'
import './style.css'

function Home() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold">TeamUp</h1>
      <p className="mt-3 text-slate-600">Frontend starter is ready.</p>
      <Link className="mt-4 inline-block text-blue-700 underline" to="/about">About</Link>
    </main>
  )
}

function About() {
  return <main className="mx-auto max-w-3xl p-8"><h1 className="text-2xl font-bold">About</h1><Link className="mt-4 inline-block text-blue-700 underline" to="/">Home</Link></main>
}

function NotFound() {
  return <main className="mx-auto max-w-3xl p-8"><h1 className="text-2xl font-bold">Page not found</h1><Link className="mt-4 inline-block text-blue-700 underline" to="/">Home</Link></main>
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
