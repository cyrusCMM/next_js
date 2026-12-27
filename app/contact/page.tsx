import styles from "../subpage.module.css";
export default function ContactPage() {
  return (
    <section className="container section">
      <span className="eyebrow">CONTACT</span>
      <h1>Let's connect</h1>
      <p className="lead">Interested in discussing a project, research collaboration or web application? You can customize the links below with your contact details.</p>
      <div className={`panel ${styles.contactBox}`}>
        <h2>Contact information</h2>
        <p>Email: <a className={styles.contactLink} href="mailto:your.email@example.com">your.email@example.com</a></p>
        <p>GitHub: <a className={styles.contactLink} href="https://github.com/cyrusCMM" target="_blank" rel="noopener noreferrer">github.com/cyrusCMM</a></p>
        <p className="muted">The email address is a placeholder. Replace it with your real address before publishing.</p>
      </div>
    </section>
  );
}
