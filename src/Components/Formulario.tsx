import { useState } from "react";
import type {
  ChangeEvent,
  FormEvent,
} from "react";

interface FormValues {
  nombre: string;
  correo: string;
  telefono: string;
  cedula: string;
  mensaje: string;
}

interface FormErrors {
  nombre?: string;
  correo?: string;
  telefono?: string;
  cedula?: string;
  mensaje?: string;
}

const inicial: FormValues = {
  nombre: "",
  correo: "",
  telefono: "",
  cedula: "",
  mensaje: "",
};

function validar(datos: FormValues): FormErrors {
  const errores: FormErrors = {};

  if (datos.nombre.trim().length < 3) {
    errores.nombre =
      "El nombre debe tener al menos 3 letras";
  }

  const correoValido =
    /^[a-zA-Z0-9]+([_%+\-][a-zA-Z0-9]+)*@[a-zA-Z]{3,}\.[a-zA-Z]{3,}$/.test(
      datos.correo
    );

  if (!correoValido) {
    errores.correo =
      "Escribe un correo válido";
  }

  const telefonoValido =
    /^(\+?1[\- ]?)?(809|829|849)[\- ]?[0-9]{3}[\- ]?[0-9]{4}$/.test(
      datos.telefono
    );

  if (!telefonoValido) {
    errores.telefono =
      "Ejemplo: 809-555-1234";
  }

  const cedulaValida =
    /^[0-9]{3}-[0-9]{7}-[0-9]$/.test(
      datos.cedula
    );

  if (!cedulaValida) {
    errores.cedula =
      "Formato: 000-0000000-0";
  }

  if (
    datos.mensaje.trim() !== "" &&
    datos.mensaje.trim().length < 10
  ) {
    errores.mensaje =
      "Debe tener al menos 10 caracteres";
  }

  return errores;
}

function Formulario() {
  const [form, setForm] =
    useState<FormValues>(inicial);

  const [errores, setErrores] =
    useState<FormErrors>({});

  const formularioVacio =
    form.nombre.trim() === "" ||
    form.correo.trim() === "" ||
    form.telefono.trim() === "" ||
    form.cedula.trim() === "";

  const existenErrores =
    Object.values(errores).some(Boolean);

  function cambiar(
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ): void {
    const { name, value } = e.target;

    const nuevoFormulario: FormValues = {
      ...form,
      [name]: value,
    };

    setForm(nuevoFormulario);
    setErrores(validar(nuevoFormulario));
  }

  function enviar(
    e: FormEvent<HTMLFormElement>
  ): void {
    e.preventDefault();

    const revision = validar(form);
    setErrores(revision);

    if (
      Object.keys(revision).length > 0
    ) {
      return;
    }

    console.log("Formulario enviado:", form);
    alert("Formulario enviado correctamente");

    setForm(inicial);
    setErrores({});
  }

  return (
    <form
      className="formulario"
      onSubmit={enviar}
      noValidate
    >
      <h2>Solicitar información</h2>

      <label htmlFor="nombre">Nombre</label>

      <input
        id="nombre"
        name="nombre"
        type="text"
        value={form.nombre}
        onChange={cambiar}
        placeholder="Nombre completo"
      />

      {errores.nombre && (
        <span className="error">
          {errores.nombre}
        </span>
      )}

      <label htmlFor="correo">
        Correo electrónico
      </label>

      <input
        id="correo"
        name="correo"
        type="email"
        value={form.correo}
        onChange={cambiar}
        placeholder="usuario@gmail.com"
      />

      {errores.correo && (
        <span className="error">
          {errores.correo}
        </span>
      )}

      <label htmlFor="telefono">Teléfono</label>

      <input
        id="telefono"
        name="telefono"
        type="tel"
        value={form.telefono}
        onChange={cambiar}
        placeholder="809-555-1234"
      />

      {errores.telefono && (
        <span className="error">
          {errores.telefono}
        </span>
      )}

      <label htmlFor="cedula">Cédula</label>

      <input
        id="cedula"
        name="cedula"
        type="text"
        value={form.cedula}
        onChange={cambiar}
        placeholder="000-0000000-0"
        maxLength={13}
      />

      {errores.cedula && (
        <span className="error">
          {errores.cedula}
        </span>
      )}

      <label htmlFor="mensaje">
        Mensaje opcional
      </label>

      <textarea
        id="mensaje"
        name="mensaje"
        rows={5}
        value={form.mensaje}
        onChange={cambiar}
        placeholder="Escribe un mensaje opcional"
      />

      {errores.mensaje && (
        <span className="error">
          {errores.mensaje}
        </span>
      )}

      <button
        type="submit"
        disabled={
          formularioVacio ||
          existenErrores
        }
      >
        Enviar
      </button>
    </form>
  );
}

export { Formulario };
export default Formulario;