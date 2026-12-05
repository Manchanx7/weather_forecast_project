export default function About() {
  return (
    <main className="page-shell content-page">
      <p className="eyebrow">A FORECAST WITH A FRIENDLY FACE</p>
      <h1>About Skycast</h1>
      <p className="lead">Skycast is a small, client-side weather app built to make a quick forecast feel calm and easy to read.</p>
      <section className="about-grid" aria-label="Application technology">
        <article><span className="about-number">01</span><h2>React</h2><p>Reusable interface components keep the dashboard, navigation, and weather details organized.</p></article>
        <article><span className="about-number">02</span><h2>React Router</h2><p>Client-side routes connect the Weather, About, and Contact pages without a full browser refresh.</p></article>
        <article><span className="about-number">03</span><h2>Open-Meteo</h2><p>A public forecast API supplies current temperature, humidity, apparent temperature, wind, and conditions.</p></article>
        <article><span className="about-number">04</span><h2>Browser storage</h2><p>Your Celsius or Fahrenheit preference is saved locally on this device for the next visit.</p></article>
      </section>
      <p className="about-footnote">No account is needed. City coordinates are included in the app, and the weather request runs directly in your browser.</p>
    </main>
  );
}
