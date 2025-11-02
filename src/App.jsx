import { useState } from "react";
import Weather from "./components/Weather";
import "./App.css"; // файл со стилями

function App() {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
  };

  return (
    <div className="app-container">
      <h1>Прогноз погоды</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Введите город..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Показать</button>
      </form>

      <Weather city={city} />
    </div>
  );
}

export default App;
