import * as c from "../content";
const { IMG } = c;
const Title = ({ small, big }) => <div className="title"><p>{small}</p><h2>{big}</h2></div>;

export default function Home({ go }) {
  const photos = [IMG.code, IMG.team, IMG.pair, IMG.desk, IMG.ideas, IMG.talk, IMG.duo, IMG.dev];
  return (
    <>
      <section className="hero" style={{ "--photo": `url("${IMG.hero}")` }}>
        <p>Your Partner in Digital Transformation</p>
        <h1>Leading the Way for Modern Businesses Software Solutions</h1>
        <p>We specialize in delivering cutting-edge technology solutions that drive growth, efficiency, and innovation. Whether you’re a startup or an enterprise, our expertise in software development, AI, and cloud solutions ensures your business stays ahead in today’s fast-paced digital world. Let’s redefine what’s possible together.</p>
        <button className="btn" onClick={() => go("About")}>Explore More</button>
      </section>

      <section id="offer" className="tint">
        <Title small="What We Offer" big="Transforming Ideas into Reality" />
        <p className="intro">We deliver tailored IT solutions to drive innovation and growth. From custom software to cybersecurity, our services empower businesses to thrive in the digital era. Let’s build your future together.</p>
        <div className="offer">
          {c.SERVICES.map(([t, d], n) => (
            <div className="tile" tabIndex="0" key={t} style={{ "--photo": `url("${photos[n]}")` }}>
              <img src={c.ICONS[n]} alt="" />
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="split dark">
        <div><h2>How We Deliver Results</h2><img src={IMG.ideas} alt="Team planning" /><a className="btn" href="#offer">See How it Works</a></div>
        <div>{c.PROCESS.map(([t, d]) => <div className="row" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>
      <section className="cta"><h2>Let’s Build the Future Together</h2><p>Partner with Aspire IT Pro and take the first step toward a smarter, more efficient future. Whether you need custom software, AI solutions, or cybersecurity, we’re here to help you succeed. Let’s collaborate and create something extraordinary.</p><button className="btn" onClick={() => go("Contact")}>Get Free Proposal</button></section>
    </>
  );
}
