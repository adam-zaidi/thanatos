import { useState } from 'react'

// Google Sheets endpoint - Update this with your Google Apps Script web app URL
const GOOGLE_SHEETS_URL = import.meta.env.VITE_GOOGLE_SHEETS_URL || ''

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function EntryForm({ formData, setFormData }) {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [emailError, setEmailError] = useState('')

  const validateEmail = (email) => {
    if (!email) {
      setEmailError('Email is required')
      return false
    }
    if (!EMAIL_REGEX.test(email)) {
      setEmailError('Please enter a valid email address')
      return false
    }
    setEmailError('')
    return true
  }

  const handleEmailChange = (e) => {
    const email = e.target.value
    setFormData({
      ...formData,
      email: email
    })
    // Clear error when user starts typing
    if (emailError && email) {
      setEmailError('')
    }
  }

  const handleEmailBlur = (e) => {
    validateEmail(e.target.value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')
    setEmailError('')

    // Validate email before submitting
    if (!validateEmail(formData.email)) {
      setIsSubmitting(false)
      return
    }

    try {
      const entryData = {
        name: formData.name,
        email: formData.email,
        year: formData.year,
        dreamMeal: formData.dreamMeal,
        timestamp: new Date().toISOString(),
        paid: false
      }

      // If Google Sheets URL is configured, send to Google Sheets
      if (GOOGLE_SHEETS_URL) {
        // Send to Google Sheets
        // Note: We use no-cors mode, so we can't see the response
        // A 403 error usually means the script needs authorization
        await fetch(GOOGLE_SHEETS_URL, {
          method: 'POST',
          mode: 'no-cors', // Required for Google Apps Script
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(entryData)
        })

        console.log('Entry sent to Google Sheets:', entryData)
        
        // Always save to localStorage as backup
        const entries = JSON.parse(localStorage.getItem('raffleEntries') || '[]')
        entries.push({ ...entryData, id: Date.now() })
        localStorage.setItem('raffleEntries', JSON.stringify(entries))
      } else {
        // Fallback to localStorage if Google Sheets URL is not configured
        const entries = JSON.parse(localStorage.getItem('raffleEntries') || '[]')
        entries.push({ ...entryData, id: Date.now() })
        localStorage.setItem('raffleEntries', JSON.stringify(entries))
        console.log('Entry saved to localStorage:', entryData)
      }

      setSubmitted(true)
    } catch (err) {
      console.error('Error saving entry:', err)
      setError('There was an error submitting your entry. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-black/50 border-2 border-macabre-gold/30 p-12">
        {!submitted ? (
          <>
            <h2 className="text-5xl font-serif text-macabre-gold text-center mb-12">
              Enter the Raffle
            </h2>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="name" className="block text-xl text-macabre-gold mb-3 font-serif">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/70 border-2 border-macabre-gold/50 text-gray-100 placeholder-gray-500 focus:border-macabre-gold focus:outline-none focus:ring-2 focus:ring-macabre-gold/50 transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xl text-macabre-gold mb-3 font-serif">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleEmailChange}
                  onBlur={handleEmailBlur}
                  required
                  className={`w-full px-4 py-3 bg-black/70 border-2 ${
                    emailError 
                      ? 'border-red-500 focus:border-red-500' 
                      : 'border-macabre-gold/50 focus:border-macabre-gold'
                  } text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-macabre-gold/50 transition-colors`}
                  placeholder="Enter your email address"
                />
                {emailError && (
                  <p className="mt-2 text-red-400 text-sm">{emailError}</p>
                )}
              </div>

              <div>
                <label htmlFor="year" className="block text-xl text-macabre-gold mb-3 font-serif">
                  Year
                </label>
                <input
                  type="text"
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/70 border-2 border-macabre-gold/50 text-gray-100 placeholder-gray-500 focus:border-macabre-gold focus:outline-none focus:ring-2 focus:ring-macabre-gold/50 transition-colors"
                  placeholder="e.g., Freshman, Sophomore, Junior, Senior, Graduate"
                />
              </div>

              <div>
                <label htmlFor="dreamMeal" className="block text-xl text-macabre-gold mb-3 font-serif">
                  Your Dream Last Meal
                </label>
                <textarea
                  id="dreamMeal"
                  name="dreamMeal"
                  value={formData.dreamMeal}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 bg-black/70 border-2 border-macabre-gold/50 text-gray-100 placeholder-gray-500 focus:border-macabre-gold focus:outline-none focus:ring-2 focus:ring-macabre-gold/50 resize-none transition-colors"
                  placeholder="Describe your ultimate dream meal in as much detail as you'd like..."
                />
              </div>

              {error && (
                <div className="p-4 bg-red-900/50 border-2 border-red-600 text-red-200 text-center">
                  {error}
                </div>
              )}
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-macabre-gold text-macabre-dark text-xl font-bold border-4 border-macabre-gold hover:bg-transparent hover:text-macabre-gold transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.5)] hover:shadow-[0_0_30px_rgba(212,175,55,0.8)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Entry'}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-serif text-macabre-gold">
                Thank You, {formData.name}!
              </h2>
              <p className="text-xl text-gray-300">
                Your entry has been received.
              </p>
            </div>
            
            <div className="pt-8 border-t border-macabre-gold/30">
              <div className="p-8 bg-black/70 border-2 border-macabre-orange/50 space-y-6">
                <p className="text-2xl text-macabre-gold font-serif">
                  Complete Your Payment
                </p>
                <p className="text-lg text-gray-300">
                  Entry fee: <span className="text-macabre-gold font-bold text-2xl">$5</span>
                </p>
                <p className="text-sm text-gray-400">
                  Click the button below to pay via Venmo and finalize your entry.
                </p>
                <a
                  href="https://venmo.com/u/adamzaidi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-10 py-4 bg-green-600 text-white text-lg font-bold hover:bg-green-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
                >
                  Pay $5 with Venmo
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
