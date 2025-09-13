import { useState } from "react";

type Props = {
  nombre: string;
};

const mensajes = [
  "Hoy es tu día de suerte",
  "Algo increíble está por suceder",
  "El éxito está más cerca de lo que crees",
  "Sonríe, el universo esta a tu favor",
  "Un reto llegará, pero sabrás superarlo",
  "Alguien especial piensa en ti",
];

function BolaMagica({ nombre }: Props) {
  const [mensaje, setMensaje] = useState<string | null>(null);
  const obtenerPrediccion = () => {
    const aleatorio = mensajes[Math.floor(Math.random() * mensajes.length)];
    setMensaje(aleatorio);
  };
  return (
    <>
      <button onClick={obtenerPrediccion}>
        Hola {nombre}, has click aqui para conocer tu destino!!!🔮
      </button>
      <p>{mensaje}</p>
    </>
  );
}

export default BolaMagica;
