// Функция переводит технические сообщения об ошибках в понятный текст для пользователя
export function normalizeErrorMessage(message) {
  if (!message) return "Произошла неизвестная ошибка.";

  const msg = message.toLowerCase().trim();

  if (msg.includes("city not found")) return "Город не найден. Проверьте написание.";
  if (msg.includes("network error")) return "Нет соединения с интернетом.";
  if (msg.includes("invalid api key")) return "Неверный API ключ. Проверьте файл .env.";
  if (msg.includes("bad request")) return "Неверный запрос. Возможно, ошибка в названии города.";
  if (msg.includes("401")) return "Ошибка авторизации API.";
  if (msg.includes("429")) return "Слишком много запросов. Попробуйте позже.";

  // Если ничего не подошло — возвращаем оригинальное сообщение
  return message;
}