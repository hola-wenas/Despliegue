import {
  useEffect,
  useRef,
  useState,
} from "react";

export function Hero() {
  const videoRef =
    useRef<HTMLVideoElement>(null);

  const audioContext =
    useRef<AudioContext | null>(null);

  const [reproduciendo, setReproduciendo] =
    useState(false);

  const [silenciado, setSilenciado] =
    useState(true);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    function actualizarEstado(): void {
      setReproduciendo(!video!.paused);
    }

    video.addEventListener(
      "play",
      actualizarEstado
    );

    video.addEventListener(
      "pause",
      actualizarEstado
    );

    return () => {
      video.removeEventListener(
        "play",
        actualizarEstado
      );

      video.removeEventListener(
        "pause",
        actualizarEstado
      );
    };
  }, []);

  function reproducirMicroAudio(): void {
    if (!audioContext.current) {
      audioContext.current =
        new AudioContext();
    }

    const contexto = audioContext.current;
    const oscilador =
      contexto.createOscillator();

    const ganancia =
      contexto.createGain();

    oscilador.type = "sine";
    oscilador.frequency.value = 520;

    ganancia.gain.setValueAtTime(
      0.04,
      contexto.currentTime
    );

    ganancia.gain.exponentialRampToValueAtTime(
      0.001,
      contexto.currentTime + 0.08
    );

    oscilador.connect(ganancia);
    ganancia.connect(contexto.destination);

    oscilador.start();
    oscilador.stop(
      contexto.currentTime + 0.08
    );
  }

  function alternarReproduccion(): void {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    reproducirMicroAudio();

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }

  function alternarAudio(): void {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    reproducirMicroAudio();

    video.muted = !video.muted;
    setSilenciado(video.muted);
  }

  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-contenido">
        <p className="hero-etiqueta">
          Repostería Rosato
        </p>

        <h2>
          Endulzamos tus momentos especiales
        </h2>

        <p>
          Descubre nuestros productos hechos para
          cada celebración.
        </p>

        <a
          href="#catalogo"
          className="hero-boton"
        >
          Ver catálogo
        </a>
      </div>

      <video
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        controls
        poster="/hero-poster.jpg"
        preload="metadata"
        onVolumeChange={(e) =>
          setSilenciado(e.currentTarget.muted)
        }
      >
        <source
          src="/hero.webm"
          type="video/webm"
        />

        <source
          src="/hero.mp4"
          type="video/mp4"
        />

        Tu navegador no soporta videos.
      </video>

      <div className="hero-controles">
        <button
          type="button"
          onClick={alternarReproduccion}
          aria-label={
            reproduciendo
              ? "Pausar video"
              : "Reproducir video"
          }
          aria-pressed={reproduciendo}
        >
          {reproduciendo ? "❚❚ Pausar" : "▶ Reproducir"}
        </button>

        <button
          type="button"
          onClick={alternarAudio}
          aria-label={
            silenciado
              ? "Activar audio"
              : "Silenciar audio"
          }
          aria-pressed={!silenciado}
        >
          {silenciado
            ? "🔇 Activar audio"
            : "🔊 Silenciar audio"}
        </button>
      </div>
    </section>
  );
}