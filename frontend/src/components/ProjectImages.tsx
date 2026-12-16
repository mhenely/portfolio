import type { ProjectImage } from "../types";
import styles from "./ProjectImages.module.css";

/** One wide screenshot, or a row of phone screenshots. */
export default function ProjectImages({ images }: { images: ProjectImage[] }) {
  return (
    <div className={images.length > 1 ? styles.phones : styles.wide}>
      {images.map((img) => (
        <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
      ))}
    </div>
  );
}
