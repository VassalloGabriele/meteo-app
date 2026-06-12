import { useState } from "react";
import Cerca from "./components/Cerca";
import MeteoMain from "./components/MeteoMain";
import MeteoDettagli from "./components/MeteoDettagli";
import "./App.css";

function App() {
  const chiave = "c0284c8ad9f40f45a18ec70f0feec1a1";
  const [dati, setDati] = useState(null);
  const [citta, setCitta] = useState("");
  const [errore, setErrore] = useState(null)
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${citta}&appid=${chiave}&units=metric&lang=it`;

  function cercaMeteo() {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.cod === "404") {
          setErrore("Città non trovata!")
          setDati(null)
        } else {
          setDati(data)
          setErrore(null)
        }
        console.log(data);
      });
  }

  return (
    <div className="container py-5">
      <Cerca onCerca={cercaMeteo} citta={citta} setCitta={setCitta} />
      {errore && <p className="text-white mt-3">{errore}</p>}
      {dati && (
        <div className="container">
          <div className="row justify-content-center gap-3">
            <div className="col-auto">
              <MeteoMain dati={dati} />
            </div>
            <div className="col-auto">
              <MeteoDettagli dati={dati} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
