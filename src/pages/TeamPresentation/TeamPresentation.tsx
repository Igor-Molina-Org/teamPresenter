import { WorkerCard } from "src/components/WorkerCard";
import styles from "./TeamPresentation.module.scss";

type TeamPresentationProps = {
  title: string;
};

export function TeamPresentation({ title }: TeamPresentationProps) {
  return (
    <div className={styles.container}>
      <h1>{title}</h1>
      <WorkerCard
        name="John Doe"
        role="mid level developer"
        imageUrl="/path/to/image.jpg"
      />
      <WorkerCard
        name="John Doe"
        role="Software Engineer"
        imageUrl="/path/to/image.jpg"
      />
      <WorkerCard
        name="John Doe"
        role="Software Engineer"
        imageUrl="/path/to/image.jpg"
      />
      <WorkerCard
        name="John Doe"
        role="Software Engineer"
        imageUrl="/path/to/image.jpg"
      />
    </div>
  );
}
