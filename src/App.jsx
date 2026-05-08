import OrbBackground from './components/OrbBackground'

export default function App() {
  return (
    <>
      <OrbBackground />
      <main style={{ position: 'relative', zIndex: 1 }} className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-indigo-950">Hey, I'm Rainier 👋</h1>
        <p className="mt-3 text-indigo-700">Frontend developer & design enthusiast</p>
      </main>
    </>
  )
}