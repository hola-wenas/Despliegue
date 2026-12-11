export interface FormValues {
  nombre: string;
  correo: string;
  telefono: string;
  cedula: string;
  mensaje: string;
}

export interface FormErrors {
  nombre?: string;
  correo?: string;
  telefono?: string;
  cedula?: string;
  mensaje?: string;
}