import ProjectCard from "../../components/ProjectCard";
import styles from "../subpage.module.css";

// This dataset is illustrative. Replace with your completed projects.
const projects = [
  {title: "Macro-Fiscal Dashboard",description: "An interactive concept for exploring GDP, inflation and government revenue forecasts.",image: "/images/dashboard.svg",technology: "React · Python"},
  {title: "Research Analytics",description: "A concept for exploring survey indicators and producing readable visual summaries.",image: "/images/analytics.svg",technology: "Data Analysis"},
  {title: "Task Manager",description: "A simple to-do application with task lists, status filters and editing.",image: "/images/tasks.svg",technology: "React · Redux"},
];
export default function ProjectsPage() {
  return (
    <section className="container section">
      <span className="eyebrow">SELECTED WORK</span>
      <h1>Projects</h1>
      <p className="lead">A few sample projects showing the kinds of applications I can build. Update the descriptions and images with your own work before publishing.</p>
      <div className={styles.cards}>{projects.map((project) => <ProjectCard key={project.title} {...project}/>)}</div>
    </section>
  );
}
