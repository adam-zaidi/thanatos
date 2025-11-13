export default function About() {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <div className="bg-black/50 border-2 border-macabre-gold/30 p-12 space-y-8">
        <h2 className="text-5xl font-serif text-macabre-gold text-center mb-8">
          The Raffle
        </h2>
        
        <div className="space-y-6 text-lg leading-relaxed text-gray-300">
          <p>
            Enter for your chance to win the meal of a lifetime. For just <span className="text-macabre-gold font-bold">$5</span>, 
            you could have our team of passionate cooks prepare your ultimate "last meal" — any fancy, elaborate, 
            or decadent dish you've ever dreamed of.
          </p>
          
          <p>
            Whether it's a perfectly seared steak with truffle butter, a multi-course tasting menu, 
            homemade pasta from scratch, or the most elaborate dessert you can imagine — if you win, 
            we'll make it happen.
          </p>
          
          <div className="pt-8 border-t border-macabre-gold/30">
            <h3 className="text-3xl font-serif text-macabre-orange mb-4">
              Giving Back
            </h3>
            <p>
              A portion of all proceeds will be donated to <a 
                href="https://www.nokidhungry.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-macabre-gold hover:text-macabre-orange underline"
              >
                No Kid Hungry
              </a>, 
              an organization dedicated to ending childhood hunger in America. By entering this raffle, 
              you're not just treating yourself to an incredible meal — you're helping ensure that 
              children have access to the nutrition they need to thrive.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
