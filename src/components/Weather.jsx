
//useState хранит данные внутри компонента,
//useEffect запускает код при изменении данных (например, при вводе нового города).
import { useEffect, useState } from "react";
import axios from "axios";
import { normalizeErrorMessage } from "../utils/normalizeErrorMessage";
import "./Weather.css"; // стили для карточки
import { 
  WiDaySunny, 
  WiCloudy, 
  WiRain, 
  WiSnow, 
  WiThunderstorm, 
  WiFog 
 } from "react-icons/wi";


function Weather({ city }) {  //Компонент Weather принимает пропс { city } — это город, который вводится в основном компоненте App.jsx.

  // состояния для данных, ошибки и индикатора загрузки
  const [data, setData] = useState(null); //хранит ответ от API (например, температура, ветер).
  const [error, setError] = useState(null); //хранит сообщение об ошибке, если город не найден или сеть недоступна.
  const [loading, setLoading] = useState(false); //показывает, идёт ли запрос (true/false).

  const apiKey = import.meta.env.VITE_API_KEY; //Берём ключ из .env
  
  useEffect(() => {  //useEffect запускается каждый раз, когда city меняется.
    
    if (!city || city.length < 2) return; // защита от пустого или слишком короткого ввода


    const controller = new AbortController(); //Создаём AbortController — чтобы можно было отменить старый запрос.

    // подготовка UI перед запросом
    setLoading(true); //включает индикатор «Загрузка данных…».
    setError(null); //очищает старую ошибку.
    setData(null); //сбрасывает старые данные, чтобы не показывались старые результаты.
 

    //делает GET-запрос на API погоды.
    axios.get("https://api.openweathermap.org/data/2.5/weather", {
        params: {
          q: city,                 //город, введённый пользователем,      
          appid: apiKey,           //ключ API 
          units: "metric",         //чтобы температура была в °C,
          lang: "ru",              //описание погоды на русском.       
        },
        signal: controller.signal, // привязываем запрос к контроллеру
  })
  
  .then(res => {
    // console.log(res.data); // <--- тут ты увидишь весь JSON в консоли
    setData(res.data)  //Когда сервер вернул ответ c API, сохраняем результат (res.data) в data.
  }) 
  .catch(err => {
    // если запрос был отменён — просто выходим, не показываем ошибку
    if (err.code === "ERR_CANCELED") return;

    const userMsg = normalizeErrorMessage(err.response?.data?.message ?? err.message);
    // иначе записываем ошибку (например, "город не найден")
    setError(userMsg); // сохраняем текст ошибки для UI
  })
  .finally(()=> {
    setLoading(false); // выключаем индикатор загрузки
  });

  // --- 5. Cleanup: отменяем предыдущий запрос ---
    return () => controller.abort();
  }, [city, apiKey]);                 // зависимость: при изменении города или ключа API);

  const getWeatherIcon = (main) => {
    switch(main) {
      case "Clear": return <WiDaySunny color="#FFD700" size={100} />;
      case "Clouds": return <WiCloudy color="#B0C4DE" size={100} />;
      case "Rain": return <WiRain color="#1E90FF" size={100} />;
      case "Snow": return <WiSnow color="#00FFFF" size={100} />;
      case "Thunderstorm": return <WiThunderstorm color="#FF4500" size={100} />;
      case "Mist":
      case "Fog": return <WiFog color="#C0C0C0" size={100} />;
      default: return <WiDaySunny color="#FFD700" size={100} />;
    }
  };


     // --- 6. UI: разные состояния ---
if (!city) return <p>Введите город, чтобы увидеть погоду</p>; // город не введён
if (loading) return <p>Загрузка...</p>;                      // данные загружаются
if (error) return <p style={{ color: "red" }}>Ошибка: {error}</p>; // произошла ошибка
  
// --- 7. UI: данные успешно получены ---
  if (data) {
    const mainWeather = data.weather[0]?.main;
    const description = data.weather[0]?.description;
  // --- карточка с погодой ---
  return (
      <div className="weather-card animate-fade-in">
        <h2>{data.name}</h2>

        <div className="weather-icon">
          {getWeatherIcon(mainWeather)}
        </div>

        <p className="temp">{Math.round(data.main.temp)}°C</p>
        <p className="desc">{description}</p>
        <p>Влажность: {data.main.humidity}%</p>
        <p>Ветер: {data.wind.speed} м/с</p>
      </div>
    );
  }

  return null;
}

export default Weather;