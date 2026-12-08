const pic = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;
export const IMG = { hero: pic("1758873268745-dd2cf0d677b5"), talk: pic("1758873268315-59a677aec4ba"), team: pic("1522071820081-009f0129c71c"), code: pic("1629904853893-c2c8981a1dc5"), ideas: pic("1758691736980-c619fa4203bb"), pair: pic("1758873268444-73528cd3ec93"), duo: pic("1759884247231-24a9d8f6d454"), desk: pic("1629904853716-f0bc54eea481"), dev: pic("1623479322729-28b25c16b011") };
export const LOGO = "https://aspireitpro.com/wp-content/uploads/2024/06/Aspire-IT-Pro-_-Logo-_-180.webp";
export const SITE = "https://aspireitpro.com/";
export const EMAIL = "Axilsoftoffice@mail.com";
export const SERVICES = [
["Software Development","Transform your vision into reality with our custom software development services. We create scalable, secure, and user-friendly applications that drive efficiency and innovation for your business."],
["Enterprise Solutions","Streamline your operations with our enterprise-grade solutions. We design and implement systems that enhance productivity, reduce costs, and ensure seamless integration across your organization."],
["UI/UX Design","Deliver exceptional user experiences with our intuitive UI/UX designs. We focus on creating visually appealing and functional interfaces that engage users and boost satisfaction."],
["Assurance and Testing","Ensure flawless performance with our comprehensive QA and testing services. We identify and resolve issues early, delivering reliable and bug-free software solutions."],
["Maintenance and Support","Keep your systems running smoothly with our 24/7 maintenance and support services. We provide timely updates, troubleshooting, and optimization to ensure uninterrupted operations."],
["DevOps Services","Accelerate your development lifecycle with our DevOps expertise. We implement automation, continuous integration, and deployment to enhance collaboration and efficiency."],
["Security Solutions","Protect your business from cyber threats with our advanced security solutions. We offer end-to-end protection, from vulnerability assessments to real-time monitoring."],
["Big Data Analytics","Unlock the power of data with our big data analytics services. We help you make data-driven decisions by analyzing trends, patterns, and insights to drive growth."]];
export const PROCESS = [
["Cutting-Edge Tools & Technologies","We use the latest tools and technologies to deliver solutions that are efficient, scalable, and future-ready. From AI to cloud platforms, we stay ahead of the curve to serve you better."],
["Tailored Software Solutions","Every business is unique, and so are our solutions. We work closely with you to understand your needs and deliver software that fits your goals perfectly."],
["Scalable Web Applications","Build dynamic, responsive, and scalable web applications with our expert team. We ensure your digital presence is robust, secure, and ready to grow with your business."],
["AI & Machine Learning Innovations","Leverage the power of AI and machine learning to automate processes, predict trends, and gain a competitive edge. Our solutions are designed to transform your business operations."]];
export const UP = "https://aspireitpro.com/wp-content/uploads/";
export const ICONS = ["SoftwareDevelopment","Enterprise-solutions","UI-UX-Design","AssuranceTesting","MaintenanceSupport","Devops-Services","Securitysolutions","Big-DataAnalysis"].map((n) => `${UP}2025/11/${n}-icon.webp`);
export const JOURNEY = [
["Vision to Reality","It all started with a vision to bridge the gap between technology and business needs. We laid the foundation for Aspire IT Pro by identifying the challenges faced by modern enterprises and crafting solutions to address them."],
["Building Expertise","We invested in building a team of skilled professionals and honing our expertise in software development, AI, and cloud solutions. This phase marked the beginning of our journey toward becoming industry leaders."],
["Delivering Impact","With a focus on quality and precision, we began delivering solutions that made a real difference. Our projects helped businesses streamline operations, enhance efficiency, and achieve their goals."],
["Continuous Innovation","Innovation is at the heart of everything we do. We continuously evaluate and improve our solutions to ensure they remain relevant, effective, and aligned with the evolving needs of our clients."]];
export const VALUES = ["Your success is our priority. We listen, understand, and deliver solutions that meet your unique needs.","We embrace new ideas and technologies to stay ahead of the curve and deliver cutting-edge solutions.","We believe in transparency, honesty, and ethical practices in everything we do.","We work closely with our clients and partners to achieve shared goals and drive success.","We are committed to delivering high-quality solutions that exceed expectations."];
// Opens the visitor's email app (no backend yet)
export function sendMail(e, subject) {
  e.preventDefault();
  const text = [...new FormData(e.target).values()].join("\n");
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(text)}`;
}
export function Form() {
  return (<form onSubmit={(e) => sendMail(e, "Contact")}><input name="name" placeholder="Name" aria-label="Name" required /><input name="email" type="email" placeholder="Email" aria-label="Email" required /><textarea name="message" rows="4" placeholder="Message" aria-label="Message" required /><button className="btn">Send</button></form>);
}
