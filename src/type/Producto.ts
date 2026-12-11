export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  tamano?: string;
}

export interface ProductCardProps {
  producto: Producto;
}