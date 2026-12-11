import {
  useEffect,
  useMemo,
  useState,
} from "react";

import "./App.css";

import { Navbar } from "./Components/NavBar";
import { ProductCard } from "./Components/ProductCard";
import { Footer } from "./Components/Footer";
import { Hero } from "./Components/Hero";
import { Formulario } from "./Components/Formulario";
import FormularioProducto from "./Components/FormularioProducto";

import type { Producto } from "./type/Producto";

const API_URL =
  "http://localhost:3000/products";

export default function App() {
  const [productos, setProductos] =
    useState<Producto[]>([]);

  const [busqueda, setBusqueda] =
    useState<string>("");

  const [cargando, setCargando] =
    useState<boolean>(true);

  const [error, setError] =
    useState<string>("");

  useEffect(() => {
    async function cargarProductos(): Promise<void> {
      try {
        setCargando(true);
        setError("");

        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
          throw new Error(
            "No se pudieron cargar los productos"
          );
        }

        const datos: Producto[] =
          await respuesta.json();

        setProductos(datos);
      } catch {
        setError(
          "Error de conexión con el servidor."
        );
      } finally {
        setCargando(false);
      }
    }

    cargarProductos();
  }, []);

  const productosFiltrados = useMemo(() => {
    const texto = busqueda
      .toLowerCase()
      .trim();

    return productos.filter((producto) =>
      producto.nombre
        .toLowerCase()
        .includes(texto)
    );
  }, [productos, busqueda]);

  function agregarProducto(
    producto: Producto
  ): void {
    setProductos((anteriores) => [
      ...anteriores,
      producto,
    ]);
  }

  return (
    <div className="app" id="inicio">
      <Navbar />

      <Hero />

      <main className="catalogo" id="catalogo">
        <h2>Catálogo de productos</h2>

        <label htmlFor="busqueda">
          Buscar producto
        </label>

        <input
          id="busqueda"
          className="busqueda"
          type="search"
          value={busqueda}
          onChange={(e) =>
            setBusqueda(e.target.value)
          }
          placeholder="Busca por nombre"
        />

        {cargando && (
          <p className="estado">
            Cargando productos...
          </p>
        )}

        {error && (
          <p className="mensaje-error">
            {error}
          </p>
        )}

        {!cargando &&
          !error &&
          productosFiltrados.length === 0 && (
            <p className="estado">
              No se encontraron productos.
            </p>
          )}

        {!cargando && !error && (
          <div className="productos">
            {productosFiltrados.map((producto) => (
              <ProductCard
                key={producto.id}
                producto={producto}
              />
            ))}
          </div>
        )}

        {/* Formulario antiguo de contacto */}
<Formulario />

{/* Formulario nuevo conectado al backend */}
<FormularioProducto
  onProductoCreado={agregarProducto}
/>
      </main>

      <Footer />
    </div>
  );
}