import { useState } from "react";
import Button from "./components/Button";
import Card, { CardBody } from "./components/Card";
import List from "./components/List";
import BolaMagica from "./components/BolaMagica";

function App() {
  const [nombre, setNombre] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const handleClick = () => setIsLoading(!isLoading);

  const list: string[] = ["Perro", "Gato", "Loro"];
  const handleSelect = (elemento: string) => {
    console.log("imprimiendo", elemento);
  };

  const contenido = list.length !== 0 && (
    <List data={list} onSelect={handleSelect} />
  );

  return (
    <Card>
      <CardBody title="Hola mundo" text="Lorem ipsum Oscar Ruiz" />
      {contenido}

      <Button isLoading={isLoading} onClick={handleClick}>
        Hola Mundo
      </Button>

      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      ></input>
      <BolaMagica nombre={nombre} />
    </Card>
  );
}

export default App;
