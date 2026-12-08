import { IMG, JOURNEY, VALUES } from "../content";
export default function About() {
  return (
    <>
      <section className="hero" style={{ "--photo": `url("${IMG.team}")` }}><p>About Us</p><h1>Your Trusted Technology Partner</h1></section>
      <section className="split">
        <div><h2>Why You Should Choose Aspire IT Pro</h2><p>We are more than just an IT company—we are your partners in innovation and growth. With a passion for technology and a commitment to excellence, we deliver cutting-edge solutions that empower businesses to thrive in the digital age. From custom software development to AI-driven insights, we help you stay ahead of the curve and achieve your goals.</p>
          <div className="stats"><div><b>250+</b>Project Done</div><div><b>98%</b>Happy Clients</div><div><b>18+</b>Year in Business</div></div>
          <a className="btn" href="#journey">What we do</a></div>
        <img src={IMG.pair} alt="Team at work" />
      </section>
      <section className="tint" id="journey">
        <div className="title"><p>Milestones That Define Us</p><h2>Our Journey</h2></div>
        <p className="intro">Our journey at Aspire IT Pro is a testament to our commitment to innovation and excellence. Here’s a look at the key milestones that have shaped our growth and success</p>
        <div className="grid">{JOURNEY.map(([t, d], i) => <article key={t}><b className="num">0{i + 1}</b><span className="tag">{["Reality", "Expertise", "Impact", "Innovation"][i]}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>
      <section className="split">
        <img src={IMG.desk} alt="Our people" />
        <div><div className="title"><p>What Guides Us</p><h2>Our Mission and Values</h2></div><p>At Aspire IT Pro, our mission is to empower businesses with technology that drives growth, innovation, and success. We are guided by a set of core values that define who we are and how we work:</p><ul>{VALUES.map((v) => <li key={v}>{v}</li>)}</ul></div>
      </section>
    </>
  );
}
