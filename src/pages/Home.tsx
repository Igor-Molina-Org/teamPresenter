import { WorkerCard } from "../components/WorkerCard";
import styles from "./Home.module.scss";

type HomeProps = {
  title: string;
};

export function Home({ title }: HomeProps) {
  return (
    <div className={styles.container}>
      <h1>{title}</h1>
      <WorkerCard
        name="John Doe"
        role="Software Engineer"
        imageUrl="/path/to/image.jpg"
      />
    </div>
  );
}
