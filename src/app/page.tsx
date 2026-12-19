export default function Home() {
  return (
    <>
      <a className="skip" href="#innhold">Hopp til innhold</a>
      <header className="header">
        <div className="shell header-inner">
          <a className="brand" href="#innhold">Minibussen</a>
          <nav aria-label="Hovedmeny">
            <a href="#turer">Turer</a>
            <a href="#bestilling">Bestilling</a>
          </nav>
        </div>
      </header>
      <main id="innhold">
        <section className="hero">
          <div className="shell hero-inner">
            <div>
              <p className="eyebrow">Nettsideforslag · Modum</p>
              <h1>Minibuss for turer og selskap</h1>
              <p className="lead">Fra korte turer i nærområdet til lengre kjøreturer.</p>
              <a className="button" href="#bestilling">Slik bestiller du</a>
            </div>
            <div className="route">
              <span className="route-stop">Fra Modum</span>
              <span className="route-stop">Dit dere skal</span>
            </div>
          </div>
        </section>
        <div className="shell details">
          <section id="turer">
            <h2>Turer med minibuss</h2>
            <p>Bestill minibuss til selskapskjøring eller en lengre tur. Trenger noen i følget plass til rullestol, oppgi det når dere tar kontakt.</p>
          </section>
          <section id="bestilling">
            <h2>Bestilling på telefon</h2>
            <p>Ha dato, hentested, reisemål og antall reisende klart når du ringer.</p>
            <p className="note">Dette er et nettsideforslag. Telefonnummeret legges inn før lansering.</p>
          </section>
        </div>
      </main>
      <footer><div className="shell">Minibussen · Modum</div></footer>
    </>
  );
}
