function MeteoMain({ dati }) {
  return (
    <div className="container text-center d-flex flex-column align-items-center">
      <div
        className="card container text-center d-flex flex-column align-items-center"
        style={{ width: "18rem" }}
      >
        <img
          src={`https://openweathermap.org/img/wn/${dati.weather[0].icon}@2x.png`}
          className="card-img-top"
          alt="meteo"
          style={{ width: "100px" }}
        />
        <div className="card-body">
          <h5 className="card-title">{dati.name}</h5>
          <p className="card-text">{dati.weather[0].description}</p>
        </div>
      </div>
    </div>
  );
}

export default MeteoMain;
