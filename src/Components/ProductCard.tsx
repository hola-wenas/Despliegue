import { useState } from "react";
import type { ProductCardProps } from "../type/Producto";
import { Modal } from "./Modal";

export function ProductCard({
  producto,
}: ProductCardProps) {
  const [cantidad, setCantidad] = useState(0);

  const [tamano, setTamano] = useState(
    producto.tamano ?? "2 libras"
  );

  const [mostrarModal, setMostrarModal] =
    useState(false);

  function agregarProducto(): void {
    if (cantidad < producto.stock) {
      setCantidad((anterior) => anterior + 1);
    }
  }

  function quitarProducto(): void {
    setCantidad((anterior) =>
      anterior > 0 ? anterior - 1 : 0
    );
  }

  return (
    <article className="product-card">
      <h3>{producto.nombre}</h3>

      <p>Precio: RD$ {producto.precio}</p>

      <p>
        Stock disponible: {producto.stock}
      </p>

      <label htmlFor={`tamano-${producto.id}`}>
        Tamaño:
      </label>

      <select
        id={`tamano-${producto.id}`}
        value={tamano}
        onChange={(e) =>
          setTamano(e.target.value)
        }
      >
        <option value="1 libra">1 libra</option>
        <option value="2 libras">2 libras</option>
        <option value="3 libras">3 libras</option>
        <option value="12 unidades">
          12 unidades
        </option>
      </select>

      <p aria-live="polite">
        Productos agregados: {cantidad}
      </p>

      <div className="cantidad-controles">
        <button
          type="button"
          onClick={quitarProducto}
          disabled={cantidad === 0}
        >
          -
        </button>

        <button
          type="button"
          onClick={agregarProducto}
          disabled={cantidad >= producto.stock}
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={() => setMostrarModal(true)}
      >
        Ver más información
      </button>

      <Modal
        abierto={mostrarModal}
        titulo={producto.nombre}
        onCerrar={() => setMostrarModal(false)}
      >
        <p>Precio: RD$ {producto.precio}</p>
        <p>Stock: {producto.stock}</p>
        <p>Tamaño seleccionado: {tamano}</p>
        <p>Cantidad seleccionada: {cantidad}</p>
      </Modal>
    </article>
  );
}