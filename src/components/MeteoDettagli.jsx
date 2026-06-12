function MeteoDettagli({ dati }) {
  return (
    <div className="container text-center d-flex flex-column align-items-center">
    <div className="card" style={{width: "18rem"}}>
      <ul className="list-group list-group-flush">
        <li className="list-group-item"><i className="bi bi-thermometer"></i> {dati.main.temp}º</li>
        <li className="list-group-item"><i className="bi bi-droplet"></i> {dati.main.humidity}%</li>
        <li className="list-group-item"><i className="bi bi-wind"></i> {dati.wind.speed}</li>
      </ul>
    </div>
    </div>
  );
}

export default MeteoDettagli;
