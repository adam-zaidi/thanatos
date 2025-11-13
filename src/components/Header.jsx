export default function Header({ onEnterClick }) {
  return (
    <div className="text-center space-y-8 py-20">
      <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-macabre-gold tracking-wider text-shadow-gold">
        EAT YOUR
      </h1>
      <h2 className="text-6xl md:text-8xl lg:text-9xl font-serif text-macabre-gold tracking-wider text-shadow-gold">
        LAST MEAL
      </h2>
      <p className="text-xl md:text-2xl lg:text-3xl text-macabre-orange font-light mt-8 text-shadow-orange">
        A Gourmet Raffle Experience
      </p>
      <button
        onClick={onEnterClick}
        className="mt-12 px-12 py-4 bg-macabre-gold text-macabre-dark text-xl md:text-2xl font-bold rounded-none border-4 border-macabre-gold hover:bg-transparent hover:text-macabre-gold transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.5)] hover:shadow-[0_0_30px_rgba(212,175,55,0.8)] cursor-pointer"
      >
        ENTER
      </button>
    </div>
  )
}
