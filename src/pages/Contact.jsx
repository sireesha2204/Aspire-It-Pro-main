import { IMG, Form } from "../content";
export default function Contact() {
  return (
    <>
      <section className="hero" style={{ "--photo": `url("${IMG.duo}")` }}><p>Contact</p><h1>Do You Need Help?</h1><p>Good draw knew bred ham busy his hour. Ask agreed answer rather joy nature admire wisdom.</p></section>
      <section className="split">
        <div><h2>Communication Information</h2><p>Connect with us effortlessly! Whether you need support, have questions, or seek collaboration, we’re here to help. Your success drives our passion and commitment.</p>
          <p>507 S 1st Ave Morton, Illinois(IL), 61550</p><p>Aspiresol Computer Systems Consultancies Co. LLC.,<br />9-30, Misa Business Center, Wavez Residence,<br />Wadi Al Safa 5, Liwan, Dubai Silicon Oasis, Dubai</p></div>
        <div className="modal"><Form /></div>
      </section>
    </>
  );
}
