# 🌤️ Weather React — React + Vite + Axios

Приложение прогноза погоды на React с использованием OpenWeatherMap API.  
Показывает температуру, влажность, описание погоды и цветную иконку.  
Пользователь вводит название города, и приложение показывает актуальную погоду.

---

## 🚀 Демо

🔗 [Live demo](https://vitalii978.github.io/weather-react/)

---

## 🧠 О проекте

Учебный проект для практики работы с:

- React (хуки useState и useEffect)  
- Axios (запросы к API)  
- Обработка ошибок и состояния загрузки  
- Работа с `.env` и защищёнными API-ключами  
- Модульная структура компонентов  
- Анимации и адаптивная вёрстка

---

## 🧩 Возможности

✅ Ввод города и отображение прогноза  
✅ Цветные иконки погоды через `react-icons`  
✅ Обработка ошибок (неверный город, нет данных)  
✅ Плавные анимации отображения информации  
✅ Центрирование интерфейса по экрану  
✅ Отмена предыдущего запроса через AbortController  

---

## 🛠️ Технологии

- ⚛️ React 18  
- ⚡ Vite  
- 🌐 Axios  
- 🎨 react-icons  
- 💅 CSS (Flexbox, адаптивная сетка)  
- 🔑 .env — безопасный API ключ

---

## 👨‍💻 Автор

**Vitalii Klymenko** — Stjørdal, Norway 🇳🇴  
Frontend Developer (React)

📧 [Email me](mailto:Vitalii.Klymenko78@gmail.com)  
🔗 [GitHub](https://github.com/Vitalii978)  
🔗 [LinkedIn](https://www.linkedin.com/in/vitalii-klymenko/)

---

## ⚙️ Установка и запуск локально

```bash
# 1. Клонировать репозиторий
git clone https://github.com/Vitalii978/weather-react.git
cd weather-react

# 2. Установить зависимости
npm install

# 3. Создать .env файл с вашим API ключом
echo "VITE_API_KEY=your_api_key" > .env

# 4. Запустить проект
npm run dev
