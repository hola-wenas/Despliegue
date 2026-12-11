import { useState } from "react";
import type { FormEvent } from "react";
import type { Producto } from "../type/Producto";

interface FormularioProductoProps {
  onProductoCreado: (
    producto: Producto
  ) => void;
}

interface FormValues {
  nombre: string;
  precio: string;
  stock: string;
}

interface FormErrors {
  nombre?: string;
  precio?: string;
  stock?: string;
}

const inicial: FormValues = {
  nombre: "",
  precio: "",
  stock: "",
};

function validar(datos: FormValues): FormErrors {
  const errores: FormErrors = {};

  const precio = Number(datos.precio);
  const stock = Number(datos.stock);

  if (datos.nombre.trim().length < 3) {
    errores.nombre =
      "El nombre debe tener al menos 3 letras";
  }

  if (
    datos.precio === "" ||
    !Number.isFinite(precio) ||
    precio < 0
  ) {
    errores.precio =
      "El precio debe ser mayor o igual a 0";
  }

  if (
    datos.stock === "" ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
    errores.stock =
      "El stock debe ser un número entero válido";
  }

  return errores;
}

function FormularioProducto({
  onProductoCreado,
}: FormularioProductoProps) {
  const [form, setForm] =
    useState<FormValues>(inicial);

  const [errores, setErrores] =
    useState<FormErrors>({});

  const [enviando, setEnviando] =
    useState(false);

  const [mensaje, setMensaje] =
    useState("");

  const formularioIncompleto =
    form.nombre.trim() === "" ||
    form.precio === "" ||
    form.stock === "";

  const existenErrores =
    Object.values(errores).some(Boolean);

  function cambiar(
    campo: keyof FormValues,
    valor: string
  ): void {
    const nuevoFormulario: FormValues = {
      ...form,
      [campo]: valor,
    };

    setForm(nuevoFormulario);
    setErrores(validar(nuevoFormulario));
    setMensaje("");
  }

  async function enviar(
    e: FormEvent<HTMLFormElement>
  ): Promise<void> {
    e.preventDefault();

    const revision = validar(form);
    setErrores(revision);

    if (
      Object.keys(revision).length > 0
    ) {
      return;
    }

    try {
      setEnviando(true);
      setMensaje("");

      const respuesta = await fetch(
        "http://localhost:3000/products",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nombre: form.nombre.trim(),
            precio: Number(form.precio),
            stock: Number(form.stock),
          }),
        }
      );

      if (!respuesta.ok) {
        throw new Error(
          "No se pudo crear el producto"
        );
      }

      const productoCreado: Producto =
        await respuesta.json();

      onProductoCreado(productoCreado);

      setForm(inicial);
      setErrores({});
      setMensaje(
        "Producto creado correctamente."
      );
    } catch {
      setMensaje(
        "Error de conexión con el servidor."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form
      className="formulario-producto"
      onSubmit={enviar}
      noValidate
    >
      <h2>Agregar producto</h2>

      <label htmlFor="producto-nombre">
        Nombre
      </label>

      <input
        id="producto-nombre"
        name="nombre"
        type="text"
        value={form.nombre}
        onChange={(e) =>
          cambiar("nombre", e.target.value)
        }
        placeholder="Nombre del producto"
      />

      {errores.nombre && (
        <span className="error">
          {errores.nombre}
        </span>
      )}

      <label htmlFor="producto-precio">
        Precio
      </label>

      <input
        id="producto-precio"
        name="precio"
        type="number"
        min="0"
        value={form.precio}
        onChange={(e) =>
          cambiar("precio", e.target.value)
        }
        placeholder="Precio"
      />

      {errores.precio && (
        <span className="error">
          {errores.precio}
        </span>
      )}

      <label htmlFor="producto-stock">
        Stock
      </label>

      <input
        id="producto-stock"
        name="stock"
        type="number"
        min="0"
        value={form.stock}
        onChange={(e) =>
          cambiar("stock", e.target.value)
        }
        placeholder="Cantidad disponible"
      />

      {errores.stock && (
        <span className="error">
          {errores.stock}
        </span>
      )}

      <button
        type="submit"
        disabled={
          formularioIncompleto ||
          existenErrores ||
          enviando
        }
      >
        {enviando
          ? "Guardando..."
          : "Agregar producto"}
      </button>

      {mensaje && (
        <p className="mensaje-formulario">
          {mensaje}
        </p>
      )}
    </form>
  );
}

export { FormularioProducto };
export default FormularioProducto;