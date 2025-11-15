# React + TypeScript Проект - Главы 8-10

Студенческий проект по изучению React и TypeScript с примерами из книги.

## 🚀 Запуск проекта

```bash
npm install
npm run dev
```

Откроется на `http://localhost:5173`

## 📚 Что внутри?

### 10 компонентов с примерами:

**Главы 8-9:**
1. **Counter** - счетчик (useState hook)
2. **useEffect** - побочные эффекты и ссылки
3. **List** - отображение списков
4. **Table** - таблицы с данными
5. **Form** - формы и валидация
6. **Conditional** - условный рендеринг (login/logout)
7. **Context** - глобальное состояние без props

**Глава 10 (REST API):**
8. **Weather API** - OpenWeather API с fetch
9. **GitHub Search** - GitHub API с Axios
10. **React Query** - TanStack Query пример

## 🎯 Основные концепции

**React (Глава 8):**
- useState - для состояния
- useEffect - для side effects
- useRef - для DOM элементов
- useContext - для глобальных данных
- Custom Hook - useTitle
- map() - для списков
- Conditional Rendering - условия

**TypeScript (Глава 9):**
- Типизация компонентов
- Interface для данных
- Типы для событий (ChangeEvent, FormEvent)
- Типы для props
- Типы для state
- Типы для ref

**REST API (Глава 10):**
- Promises и async/await
- Fetch API для HTTP запросов
- Axios библиотека
- React Query (TanStack Query)
- Обработка ошибок и race conditions
- Работа с OpenWeather и GitHub API

## 📖 Документация

- **ANSWERS.md** - ответы на вопросы из всех глав книги
- **EXPLANATION.md** - подробное объяснение функционалов с примерами
- **README_CHAPTER10.md** - подробная документация по работе с REST API (Глава 10)

## 🎨 Дизайн

Простой студенческий дизайн:
- Темная тема по умолчанию
- Светлая тема в media query
- Простые стили CSS
- Читаемые тексты

## 📂 Структура

```
src/
├── components/     # React компоненты (.tsx)
├── context/        # Context API (.ts)
├── hooks/          # Custom hooks (.ts)
├── styles/         # CSS файлы
├── App.tsx         # Главный компонент
└── main.tsx        # Точка входа
```

## 💻 TypeScript примеры

**Типизация состояния:**
```typescript
const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User>({...});
```

**Типизация props:**
```typescript
interface LoginProps {
  onLogin: () => void;
}

function Login({ onLogin }: LoginProps) {...}
```

**Типизация событий:**
```typescript
const handleChange = (event: ChangeEvent<HTMLInputElement>) => {...};
const handleSubmit = (event: FormEvent<HTMLFormElement>) => {...};
```

**Interface для данных:**
```typescript
interface Car {
  id: number;
  brand: string;
  model: string;
}
```

## 💡 Как использовать?

1. Запусти проект: `npm run dev`
2. Открой в браузере
3. Кликай на кнопки навигации
4. Смотри разные примеры
5. Читай ANSWERS.md для ответов на вопросы
6. Читай README_CHAPTER10.md для работы с REST API

## 🔗 Дополнительно

- **README_CHAPTER10.md** - полная документация по главе 10 (REST API)
  - Установка зависимостей (axios, react-query)
  - Примеры использования всех компонентов
  - API документация
  - Обработка ошибок
  - Советы и best practices

---

**Сделано для изучения React + TypeScript + REST API 🎓**



