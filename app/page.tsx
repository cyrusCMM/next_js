import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

// Server Component: Next.js can render this page on the server.
export default function HomePage() {
  return (
    <section className="container hero">
      <div>
        <span className="eyebrow">Economics · Data Science · Web Development</span>
        <h1>Building tools that turn <span className="accent">data into decisions.</span></h1>
        <p className="lead">Welcome to my portfolio. I work at the intersection of economic analysis, data science and modern web development, creating practical tools for research and forecasting.</p>
        <div className={styles.actions}>
          <Link className="button" href="/projects">Explore projects</Link>
          <Link className="button buttonOutline" href="/contact">Get in touch</Link>
        </div>
        <div className={styles.highlights}>
          <span>React &amp; Next.js</span><span>Python &amp; APIs</span><span>Data &amp; Analytics</span>
        </div>
      </div>
      <div className={styles.portraitWrap}>
        <Image src="/images/profile.svg" width={480} height={480} alt="Illustrated profile placeholder" priority className={styles.portrait}/>
        <p className={styles.imageNote}>Replace this illustration with your own profile picture.</p>
      </div>
    </section>
  );
}
