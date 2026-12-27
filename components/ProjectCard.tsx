import Image from "next/image";
import styles from "../app/subpage.module.css";

// Reusable component: each project is displayed with props.
interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technology: string;
}
export default function ProjectCard({ title, description, image, technology }: ProjectCardProps) {
  return (
    <article className={`panel ${styles.card}`}>
      <Image src={image} alt={`${title} illustration`} width={640} height={360} className={styles.cardImage}/>
      <h2>{title}</h2>
      <p>{description}</p>
      <span className={styles.tag}>{technology}</span>
    </article>
  );
}
