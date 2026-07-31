import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Icono al final: se desplaza al pasar el cursor. */
  iconEnd?: IconName;
  /** Icono al inicio, para canales de contacto. */
  iconStart?: IconName;
  /** Ocupa todo el ancho disponible. */
  block?: boolean;
  className?: string;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Botón único del sistema. Se renderiza como <a> si recibe href
 * y como <button> en caso contrario, con los mismos estilos.
 */
export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    iconEnd,
    iconStart,
    block = false,
    className,
    ...rest
  } = props;

  const classes = [
    styles.button,
    styles[variant],
    size !== "md" && styles[size],
    block && styles.block,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const iconSize = size === "sm" ? 15 : 17;

  const content = (
    <>
      {iconStart ? <Icon name={iconStart} size={iconSize} className={styles.icon} /> : null}
      <span>{children}</span>
      {iconEnd ? (
        <Icon name={iconEnd} size={iconSize} className={`${styles.icon} ${styles.iconEnd}`} />
      ) : null}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    // Los enlaces externos se abren en otra pestaña de forma segura.
    const isExternal = anchorProps.href?.startsWith("http");
    return (
      <a
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : null)}
        {...anchorProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
