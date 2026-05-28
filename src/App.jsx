import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-pizza-cream">
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
      </main>
      <Footer />
    </div>
  )
}

export default App