function Cerca({ onCerca, citta, setCitta }) {
  return (
    <div className="d-flex justify-content-center gap-2 py-4">
      <input
        type="text"
        placeholder="Scrivi la tua città"
        value={citta}
        onChange={(e) => setCitta(e.target.value)}
        className="form-control w-25"
      />
      <button onClick={onCerca} className="btn btn-light">Cerca</button>
    </div>
  );
}

export default Cerca;