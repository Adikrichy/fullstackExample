# React Chapter 10 - Consuming REST API

Документация по работе с REST API в React приложении. Глава 10 из книги "Full-Stack Development with Spring Boot 3 and React".

## 📋 Содержание

- [Установка](#установка)
- [Компоненты](#компоненты)
- [Технологии](#технологии)
- [Примеры использования](#примеры-использования)
- [API документация](#api-документация)
- [Обработка ошибок](#обработка-ошибок)

---

## 🚀 Установка

### Требуемые зависимости

```bash
npm install axios @tanstack/react-query@4
```

### Запуск проекта

```bash
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`

---

## 📦 Компоненты

### 1. WeatherApp - OpenWeather API

**Расположение:** `src/components/WeatherApp.tsx`

**Описание:** Компонент для получения текущей погоды по названию города через OpenWeather API.

**Как использовать:**
1. Откройте компонент "Weather API" в навигации
2. Введите ваш API ключ от OpenWeather (если первый раз)
3. Введите название города (например: "London", "Moscow", "New York")
4. Нажмите "Fetch Weather" или Enter
5. Увидите температуру, описание и иконку погоды

**Получение API ключа:**
- Зарегистрируйтесь на [openweathermap.org](https://openweathermap.org/api)
- Перейдите в раздел API Keys
- Скопируйте ваш ключ (активация может занять до 2 часов)

**Технические детали:**
- Использует `fetch()` API для HTTP запросов
- `useEffect` для автоматической загрузки при изменении города
- Обработка ошибок и состояний загрузки
- Условный рендеринг для разных состояний

**Пример кода:**
```typescript
useEffect(() => {
  if (apiKey) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&APIKey=${apiKey}&units=metric`)
      .then(response => response.json())
      .then(result => {
        setWeather({
          temp: result.main.temp,
          desc: result.weather[0].main,
          icon: result.weather[0].icon
        });
      })
      .catch(err => console.error(err));
  }
}, [city, apiKey]);
```

---

### 2. GitHubSearch - GitHub API с Axios

**Расположение:** `src/components/GitHubSearch.tsx`

**Описание:** Поиск репозиториев на GitHub по ключевому слову с использованием библиотеки Axios.

**Как использовать:**
1. Откройте компонент "GitHub Search" в навигации
2. Введите ключевое слово для поиска (например: "react", "vue", "typescript")
3. Нажмите "Fetch" или Enter
4. Результаты отобразятся в таблице с названиями и ссылками

**Особенности:**
- Использует библиотеку `axios` для HTTP запросов
- TypeScript типизация для безопасности типов
- Обработка состояний загрузки и ошибок
- Таблица результатов с кликабельными ссылками

**API Endpoint:**
```
GET https://api.github.com/search/repositories?q={keyword}
```

**Важно:** GitHub API имеет лимит **10 запросов в минуту** без аутентификации. При превышении лимита нужно подождать 1 минуту.

**Пример кода:**
```typescript
const handleClick = () => {
  axios.get<{ items: Repository[] }>(
    `https://api.github.com/search/repositories?q=${keyword}`
  )
    .then(response => setRepodata(response.data.items))
    .catch(err => console.error(err));
};
```

**TypeScript типы:**
```typescript
type Repository = {
  id: number;
  full_name: string;
  html_url: string;
};
```

---

### 3. GitHubReactQuery - React Query Example

**Расположение:** `src/components/GitHubReactQuery.tsx`

**Описание:** Демонстрация использования React Query (TanStack Query) для работы с GitHub API.

**Как использовать:**
1. Откройте компонент "React Query" в навигации
2. Компонент автоматически загрузит репозитории с ключевым словом "react"
3. Данные автоматически обновятся при возврате фокуса на окно

**Преимущества React Query:**
- ✅ Автоматическое кэширование данных
- ✅ Автоматическое обновление при фокусе окна
- ✅ Управление состояниями (loading, error, success)
- ✅ Меньше кода для управления состоянием
- ✅ Встроенная обработка ошибок

**Настройки:**
```typescript
const { isLoading, isError, data } = useQuery({
  queryKey: ['repositories'],
  queryFn: getRepositories,
  staleTime: 60 * 1000, // Данные свежие 1 минуту
});
```

**Автоматическое обновление:**
- При возврате фокуса на окно браузера
- При переподключении сети
- При монтировании компонента

**Пример кода:**
```typescript
const getRepositories = async () => {
  const response = await axios.get(
    "https://api.github.com/search/repositories?q=react"
  );
  return response.data.items;
};

const { isLoading, isError, data } = useQuery({
  queryKey: ['repositories'],
  queryFn: getRepositories,
});
```

---

## 🛠 Технологии

### Promises и async/await

**Promises:**
```javascript
fetch('https://api.example.com')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

**async/await:**
```javascript
const fetchData = async () => {
  try {
    const response = await fetch('https://api.example.com');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
};
```

### Fetch API

**GET запрос:**
```javascript
fetch('https://api.example.com/data')
  .then(response => {
    if (response.ok) {
      return response.json();
    }
    throw new Error('Network response was not ok');
  })
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

**POST запрос:**
```javascript
fetch('https://api.example.com/data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ key: 'value' })
})
  .then(response => response.json())
  .then(data => console.log(data));
```

### Axios

**GET запрос:**
```javascript
axios.get('https://api.example.com/data')
  .then(response => console.log(response.data))
  .catch(error => console.error(error));
```

**POST запрос:**
```javascript
axios.post('https://api.example.com/data', { newObject })
  .then(response => console.log(response.data))
  .catch(error => console.error(error));
```

**С TypeScript:**
```typescript
type MyDataType = {
  id: number;
  name: string;
};

axios.get<MyDataType>('https://api.example.com/data')
  .then(response => console.log(response.data))
  .catch(error => console.error(error));
```

### React Query

**Настройка:**
```typescript
// main.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

**Использование:**
```typescript
const { isLoading, isError, data } = useQuery({
  queryKey: ['key'],
  queryFn: fetchFunction,
  staleTime: 60 * 1000,
});
```

---

## 📖 Примеры использования

### Пример 1: Простой fetch запрос

```typescript
import { useState, useEffect } from 'react';

function MyComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(response => response.json())
      .then(result => setData(result))
      .catch(error => console.error(error));
  }, []);

  return <div>{data && <p>{data.name}</p>}</div>;
}
```

### Пример 2: Axios с TypeScript

```typescript
import axios from 'axios';

type User = {
  id: number;
  name: string;
  email: string;
};

function UserComponent() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    axios.get<User[]>('https://api.example.com/users')
      .then(response => setUsers(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### Пример 3: React Query

```typescript
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

function Repositories() {
  const { isLoading, isError, data } = useQuery({
    queryKey: ['repositories'],
    queryFn: async () => {
      const response = await axios.get('https://api.github.com/search/repositories?q=react');
      return response.data.items;
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error...</p>;

  return (
    <ul>
      {data.map(repo => (
        <li key={repo.id}>{repo.full_name}</li>
      ))}
    </ul>
  );
}
```

---

## 🔧 API Документация

### OpenWeather API

**Endpoint:**
```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&APIKey={key}&units=metric
```

**Параметры:**
- `q` - название города
- `APIKey` - ваш API ключ
- `units` - единицы измерения (metric для °C)

**Ответ:**
```json
{
  "main": {
    "temp": 15.5
  },
  "weather": [
    {
      "main": "Clear",
      "icon": "01d"
    }
  ]
}
```

**Иконки:**
```
https://openweathermap.org/img/wn/{icon}@2x.png
```

### GitHub API

**Endpoint:**
```
GET https://api.github.com/search/repositories?q={keyword}
```

**Параметры:**
- `q` - ключевое слово для поиска

**Ответ:**
```json
{
  "items": [
    {
      "id": 123,
      "full_name": "owner/repo",
      "html_url": "https://github.com/owner/repo"
    }
  ]
}
```

**Лимиты:**
- Без аутентификации: 10 запросов в минуту
- С аутентификацией: 30 запросов в минуту

---

## ⚠️ Обработка ошибок

### Race Conditions

**Проблема:** Если компонент делает несколько запросов быстро, может возникнуть race condition.

**Решение с cleanup:**
```typescript
useEffect(() => {
  let ignore = false;

  fetch(`https://api.example.com/data/${id}`)
    .then(response => response.json())
    .then(data => {
      if (!ignore) {
        setData(data);
      }
    });

  return () => {
    ignore = true;
  };
}, [id]);
```

**Решение с React Query:**
React Query автоматически обрабатывает race conditions через concurrency control.

### Обработка ошибок в Fetch

```typescript
fetch('https://api.example.com/data')
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => {
    console.error('Error:', error);
    // Показать сообщение пользователю
  });
```

### Обработка ошибок в Axios

```typescript
axios.get('https://api.example.com/data')
  .then(response => console.log(response.data))
  .catch(error => {
    if (error.response) {
      // Сервер ответил с ошибкой
      console.error('Error status:', error.response.status);
    } else if (error.request) {
      // Запрос был сделан, но ответа нет
      console.error('No response received');
    } else {
      // Ошибка при настройке запроса
      console.error('Error:', error.message);
    }
  });
```

### Обработка ошибок в React Query

```typescript
const { isLoading, isError, error, data } = useQuery({
  queryKey: ['data'],
  queryFn: fetchData,
  retry: 3, // Повторить 3 раза при ошибке
  retryDelay: 1000, // Задержка 1 секунда
});

if (isError) {
  return <div>Error: {error.message}</div>;
}
```

---

## 🎨 Стилизация

Все компоненты используют единый неоновый дизайн:
- **Cyan (#00d4ff)** - основной цвет
- **Green (#00ff88)** - акцентный цвет
- **Red (#ff6b6b)** - цвет ошибок

Стили находятся в:
- `src/styles/Weather.css`
- `src/styles/GitHub.css`

---

## 📚 Дополнительные ресурсы

- [OpenWeather API Documentation](https://openweathermap.org/api)
- [GitHub REST API Documentation](https://docs.github.com/en/rest)
- [Axios Documentation](https://axios-http.com/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

---

## 💡 Советы

1. **OpenWeather API:**
   - Получите API ключ заранее (активация до 2 часов)
   - Используйте английские названия городов
   - Проверяйте статус ответа перед использованием данных

2. **GitHub API:**
   - Не делайте слишком много запросов подряд
   - Используйте конкретные ключевые слова
   - Рассмотрите аутентификацию для увеличения лимита

3. **React Query:**
   - Используйте уникальные `queryKey` для разных запросов
   - Настройте `staleTime` в зависимости от частоты обновления данных
   - Используйте `invalidateQueries` для обновления кэша после мутаций

---

**Сделано для изучения работы с REST API в React 🚀**

