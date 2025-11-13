import { useState } from 'react'
import Header from './components/Header'
import About from './components/About'
import EntryForm from './components/EntryForm'
import splashImage from './assets/splash.png'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    year: '',
    dreamMeal: ''
  })

  const scrollToForm = () => {
    document.getElementById('entry-form').scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-macabre-dark via-black to-macabre-dark">
      {/* Splash Screen/Header */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Background image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${splashImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        {/* Gradient overlay for better text readability - lighter overlay */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 text-center px-4 w-full">
          <Header onEnterClick={scrollToForm} />
        </div>
        {/* Decorative border effect */}
        <div className="absolute inset-4 border-2 border-macabre-gold opacity-20 pointer-events-none hidden md:block z-20" />
      </div>

      {/* About Section */}
      <About />

      {/* Entry Form Section */}
      <div id="entry-form" className="py-20 px-4">
        <EntryForm formData={formData} setFormData={setFormData} />
      </div>
    </div>
  )
}

export default App
