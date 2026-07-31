import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button } from "../../ui/Button/Button";
import { Icon } from "../../icons";
import { site } from "../../../data/site";
import styles from "./ContactForm.module.css";

interface FormValues {
  nombre: string;
  empresa: string;
  correo: string;
  mensaje: string;
}

type FieldName = keyof FormValues;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

const emptyForm: FormValues = { nombre: "", empresa: "", correo: "", mensaje: "" };

/** Validación mínima y suficiente: no pedir más de lo necesario. */
function validate(values: FormValues): Errors {
  const errors: Errors = {};

  if (!values.nombre.trim()) errors.nombre = "Indíquenos su nombre.";
  if (!values.correo.trim()) {
    errors.correo = "Necesitamos un correo para responderle.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.correo.trim())) {
    errors.correo = "Revise el formato del correo.";
  }
  if (values.mensaje.trim().length < 10) {
    errors.mensaje = "Cuéntenos brevemente qué necesita.";
  }

  return errors;
}

/** Correo prellenado: alternativa cuando no hay endpoint configurado. */
function buildMailto(values: FormValues) {
  const subject = `Consulta desde el sitio web — ${values.nombre}`;
  const body = [
    `Nombre: ${values.nombre}`,
    `Empresa: ${values.empresa || "No indicada"}`,
    `Correo: ${values.correo}`,
    "",
    values.mensaje,
  ].join("\n");

  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as FieldName;
    setValues((current) => ({ ...current, [field]: event.target.value }));
    // Se limpia el error en cuanto el visitante corrige el campo.
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (!site.formEndpoint) {
      // Sin servicio de formularios: abrimos el cliente de correo.
      window.location.href = buildMailto(values);
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Respuesta ${response.status}`);
      setStatus("success");
      setValues(emptyForm);
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className={styles.card}>
        <div className={styles.success} role="status">
          <span className={styles.successIcon}>
            <Icon name="check" size={26} />
          </span>
          <h3 className={styles.successTitle}>Mensaje enviado</h3>
          <p className={styles.successText}>
            Gracias por escribirnos. Le responderemos dentro del siguiente día hábil. Si necesita
            algo urgente, escríbanos por WhatsApp.
          </p>
          <Button variant="secondary" size="sm" onClick={() => setStatus("idle")}>
            Enviar otro mensaje
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="nombre">
              Nombre
            </label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              autoComplete="name"
              placeholder="Su nombre"
              value={values.nombre}
              onChange={handleChange}
              className={[styles.input, errors.nombre && styles.inputInvalid]
                .filter(Boolean)
                .join(" ")}
              aria-invalid={errors.nombre ? true : undefined}
              aria-describedby={errors.nombre ? "error-nombre" : undefined}
            />
            {errors.nombre ? (
              <span id="error-nombre" className={styles.error}>
                {errors.nombre}
              </span>
            ) : null}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="empresa">
              Empresa <span className={styles.optional}>(opcional)</span>
            </label>
            <input
              id="empresa"
              name="empresa"
              type="text"
              autoComplete="organization"
              placeholder="Nombre de su empresa"
              value={values.empresa}
              onChange={handleChange}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="correo">
            Correo
          </label>
          <input
            id="correo"
            name="correo"
            type="email"
            autoComplete="email"
            placeholder="usted@empresa.com"
            value={values.correo}
            onChange={handleChange}
            className={[styles.input, errors.correo && styles.inputInvalid]
              .filter(Boolean)
              .join(" ")}
            aria-invalid={errors.correo ? true : undefined}
            aria-describedby={errors.correo ? "error-correo" : undefined}
          />
          {errors.correo ? (
            <span id="error-correo" className={styles.error}>
              {errors.correo}
            </span>
          ) : null}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="mensaje">
            ¿En qué le podemos ayudar?
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            placeholder="Cuéntenos qué necesita resolver: reportería manual, un sistema a la medida, un equipo de datos…"
            value={values.mensaje}
            onChange={handleChange}
            className={[styles.textarea, errors.mensaje && styles.inputInvalid]
              .filter(Boolean)
              .join(" ")}
            aria-invalid={errors.mensaje ? true : undefined}
            aria-describedby={errors.mensaje ? "error-mensaje" : undefined}
          />
          {errors.mensaje ? (
            <span id="error-mensaje" className={styles.error}>
              {errors.mensaje}
            </span>
          ) : null}
        </div>

        <Button type="submit" block iconEnd="arrowRight" disabled={status === "sending"}>
          {status === "sending" ? "Enviando…" : "Enviar mensaje"}
        </Button>

        {status === "error" ? (
          <p className={styles.error} role="alert">
            No pudimos enviar el mensaje. Inténtelo de nuevo o escríbanos por WhatsApp.
          </p>
        ) : null}

        <p className={styles.note}>
          Sus datos se usan únicamente para responder su consulta. No compartimos información con
          terceros.
        </p>
      </form>
    </div>
  );
}
