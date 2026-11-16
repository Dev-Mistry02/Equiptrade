import { ArrowRight } from 'lucide-react'

const expertise = [
  {
    title: '01 | Emergency Breakdown Sourcing',
    text: 'When critical equipment fails, waiting weeks for OEM lead times isn\'t an option. Quickly discover ready-to-dispatch DG sets, transformers, motors, panels, and switchgears from verified plants and suppliers across India.',
  },
  {
    title: '02 | Liquidate Dead Stock & Surplus Spares',
    text: 'Unlock working capital trapped in your store room. List unused MRO spares, insurance inventory, and surplus components so other industrial buyers can put them to productive use.',
  },
  {
    title: '03 | Heavy Equipment & Machinery Rentals',
    text: 'Have idle DG sets, cranes, or utility assets? List them for rent on EquipTrade India and connect directly with project managers and maintenance heads looking for short- or long-term deployment.',
  },
  {
    title: '04 | Direct Engineer-to-Owner Connect',
    text: 'No hidden brokerage or unnecessary layers. Review complete technical specifications upfront and connect directly with verified buyers, sellers, and plant heads to close deals faster.',
  },
]

export default function About({ navigate }) {
  return (
    <main className="info-page about-page">
      <header className="about-intro">
        <div className="container about-copy">
          <span className="eyebrow">ABOUT EQUIPTRADE INDIA</span>
          <h1>India’s B2B Marketplace for Industrial Machinery, Rentals &amp; Surplus Spares.</h1>
          <p className="about-lead">Connecting manufacturing plants, utility engineers, and equipment owners directly—reducing breakdown downtime and turning idle assets into working capital.</p>
        </div>
      </header>

      <section className="about-section about-mission container">
        <span className="eyebrow">WHO WE ARE</span>
        <h2>Built by Plant Engineers. Designed for Industrial Speed.</h2>
        <p>EquipTrade India is a dedicated B2B digital marketplace created to solve two of the biggest challenges in manufacturing and power operations: costly unplanned breakdown downtime and crores of rupees locked in idle machinery or dead-stock spares.</p>
        <p>Backed by over a decade of hands-on experience in power plant operations, electrical distribution, and industrial maintenance, we bridge the gap between plants that urgently need equipment and businesses holding ready-to-deploy machines or unused inventory—with zero middleman delays.</p>
      </section>

      <section className="about-expertise">
        <div className="container">
          <div className="about-section-heading">
            <span className="eyebrow">HOW WE HELP INDUSTRIES</span>
            <h2>Practical solutions that keep your plant running.</h2>
          </div>
          <div className="about-expertise-list">
            {expertise.map(({ title, text }, index) => (
              <article className="about-expertise-item" key={title}>
                <span className="about-expertise-number">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section container">
        <span className="eyebrow">OUR MISSION</span>
        <h2>Zero avoidable downtime. Maximum asset utilization.</h2>
        <p>Our mission is to build India’s most reliable industrial resource-sharing network—where every idle machine finds a project and every maintenance engineer finds critical spares within hours instead of weeks.</p>
        <p>Whether you are managing a captive power plant, running a continuous process industry, or operating a heavy machinery fleet, EquipTrade India gives your team real-time visibility into available industrial inventory nationwide.</p>
      </section>

      <section className="about-distribution">
        <div className="container about-distribution-inner">
          <div>
            <span className="eyebrow">FOR PLANTS, DEALERS &amp; FLEET OWNERS</span>
            <h2>Bringing industrial assets closer to the plant floor.</h2>
          </div>
          <p>From single-component MRO spares to heavy utility infrastructure, EquipTrade India empowers procurement teams and asset owners to buy, sell, and rent with complete technical clarity and speed.</p>
        </div>
      </section>

      <section className="about-section container about-quality">
        <span className="eyebrow">OUR COMMITMENT</span>
        <h2>Transparency, technical clarity, and direct trust.</h2>
        <div className="about-quality-copy">
          <p>Industrial procurement demands accurate specifications and dependable counterparties. Every listing on EquipTrade India is structured around clear technical parameters so plant engineers can evaluate compatibility before making a call.</p>
          <p>Whether you want to source an urgent replacement, rent out heavy machinery, or monetize surplus store inventory, EquipTrade India puts complete control directly in your hands.</p>
        </div>
        <button className="about-text-link" onClick={() => navigate('browse')}>Explore equipment <ArrowRight size={17} /></button>
      </section>
    </main>
  )
}