import styles from "../subpage.module.css";

export default function AboutPage() {
  return (
    <section className="container section">
      <span className="eyebrow">ABOUT ME</span>
      <h1>My background &amp; skills</h1>
      <p className="lead">I combine economic research, quantitative analysis, and software development to create useful data products. This example portfolio can be personalized with a detailed professional biography.</p>
      <div className={styles.columns}>
        <article className="panel"><h2>Technical skills</h2><ul><li>Python, SQL and data analytics</li><li>React, Next.js and TypeScript</li><li>API integration and data visualization</li><li>Econometric and fiscal modelling</li></ul></article>
        <article className="panel"><h2>What I enjoy building</h2><ul><li>Interactive forecasting dashboards</li><li>Research and policy analysis tools</li><li>Clean, responsive websites</li><li>Reusable components and data workflows</li></ul></article>
      </div>
    </section>
  );
}
