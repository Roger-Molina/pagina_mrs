import { Icon } from "../../icons";
import { usePointerSpotlight } from "../../../hooks/usePointerSpotlight";
import { useRevealProps } from "../../../hooks/useReveal";
import type { Service } from "../../../lib/types";
import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  service: Service;
  /** Retraso de la aparición, para escalonar la rejilla. */
  delay?: number;
}

export function ServiceCard({ service, delay = 0 }: ServiceCardProps) {
  const onPointerMove = usePointerSpotlight<HTMLLIElement>();
  const reveal = useRevealProps<HTMLLIElement>(delay);

  return (
    <li
      ref={reveal.ref}
      style={reveal.style}
      className={[styles.card, service.featured && styles.featured, reveal.className]
        .filter(Boolean)
        .join(" ")}
      onPointerMove={onPointerMove}
    >
      <div className={styles.head}>
        <span className={styles.iconBox}>
          <Icon name={service.icon} size={22} />
        </span>
        <span className={styles.index}>{service.index}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.main}>
          <h3 className={styles.title}>{service.title}</h3>
          <p className={styles.description}>{service.description}</p>
        </div>

        <ul className={styles.deliverables}>
          {service.deliverables.map((deliverable) => (
            <li key={deliverable} className={styles.deliverable}>
              <Icon name="check" size={13} className={styles.check} />
              {deliverable}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
