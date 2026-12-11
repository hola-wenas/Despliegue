import {
  useEffect,
  useRef,
  type ReactNode,
} from "react";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  children: ReactNode;
  onCerrar: () => void;
}

export function Modal({
  abierto,
  titulo,
  children,
  onCerrar,
}: ModalProps) {
  const dialogo =
    useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const elemento = dialogo.current;

    if (!elemento) {
      return;
    }

    if (abierto && !elemento.open) {
      elemento.showModal();
    }

    if (!abierto && elemento.open) {
      elemento.close();
    }
  }, [abierto]);

  return (
    <dialog
      ref={dialogo}
      onClose={onCerrar}
      aria-labelledby="titulo-modal"
    >
      <h2 id="titulo-modal">{titulo}</h2>

      {children}

      <button
        type="button"
        onClick={onCerrar}
      >
        Cerrar
      </button>
    </dialog>
  );
}