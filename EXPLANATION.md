# 📘 Объяснение всех функционалов React проекта

## 🎯 1. Counter Component - useState Hook

**Что это:** Счетчик с тремя кнопками

**За что отвечает:**
- `useState(0)` - создает состояние (state) с начальным значением 0
- `count` - текущее значение счетчика
- `setCount` - функция для изменения значения счетчика

**Как работает:**

```jsx
const [count, setCount] = useState(0);
```

- `useState` - это хук, который добавляет состояние в функциональный компонент
- Когда мы нажимаем кнопку, вызывается `setCount`
- React перерисовывает компонент с новым значением

**Пример:**

```jsx
// Увеличить счетчик
onClick={() => setCount(prevCount => prevCount + 1)}

// prevCount - это предыдущее значение
// prevCount + 1 - новое значение
```

**Почему используем функцию `prevCount => prevCount + 1`?**

Потому что обновления состояния асинхронные. Если мы напишем просто `setCount(count + 1)`, то при быстрых кликах может быть баг. С функцией React гарантирует, что мы используем самое свежее значение.

---

## 🔄 2. useEffect & useRef - Side Effects и Ссылки

**Что это:** Компонент для работы с побочными эффектами и DOM элементами

### useEffect Hook

**За что отвечает:**
- Выполнение кода после рендеринга
- Подписка на изменения
- Очистка ресурсов

**Как работает:**

```jsx
useEffect(() => {
  console.log('Count изменился:', count);
  document.title = `Count: ${count}`;
}, [count]);
```

**Объяснение:**
- Первый параметр - функция, которая выполнится
- Второй параметр `[count]` - массив зависимостей
- Эффект выполнится только когда `count` изменится

**Пример с пустым массивом:**

```jsx
useEffect(() => {
  console.log('Компонент загрузился');
}, []);
```

- Выполнится **только один раз** при первой загрузке
- Аналог `componentDidMount` из классовых компонентов

### useRef Hook

**За что отвечает:**
- Доступ к DOM элементам
- Хранение значений между рендерами (без перерисовки)

**Как работает:**

```jsx
const inputRef = useRef(null);

// В JSX
<input ref={inputRef} />

// Для фокуса
inputRef.current.focus();
```

**Объяснение:**
- `useRef` создает объект с свойством `current`
- `inputRef.current` - это сам DOM элемент
- Мы можем вызывать его методы (focus, blur, etc.)

**Для хранения значений:**

```jsx
const renderCount = useRef(0);

useEffect(() => {
  renderCount.current = renderCount.current + 1;
});
```

- Значение сохраняется между рендерами
- Изменение `useRef` НЕ вызывает перерисовку (в отличие от useState)

---

## 📋 3. List Component - Работа со списками

**Что это:** Отображение массива данных в виде списка

**За что отвечает:**
- Преобразование массива в JSX элементы
- Динамическое отображение данных

**Как работает:**

```jsx
const data = [1, 2, 3, 4, 5];

{data.map((number, index) => (
  <li key={index}>Listitem {number}</li>
))}
```

**Объяснение:**
- `map()` - метод массива, который создает новый массив
- Для каждого элемента `number` создается `<li>`
- `key={index}` - уникальный ключ (нужен React для оптимизации)

**Почему нужен key?**

React использует keys чтобы понять:
- Какие элементы изменились
- Какие были добавлены
- Какие были удалены

Без key React будет перерисовывать весь список каждый раз.

---

## 📊 4. Table Component - Таблицы

**Что это:** Отображение данных в табличном формате

**За что отвечает:**
- Рендеринг массива объектов в таблицу
- Работа со структурированными данными

**Как работает:**

```jsx
const data = [
  { id: 1, brand: 'Ford', model: 'Mustang' },
  { id: 2, brand: 'VW', model: 'Beetle' }
];

{data.map((item) => (
  <tr key={item.id}>
    <td>{item.brand}</td>
    <td>{item.model}</td>
  </tr>
))}
```

**Объяснение:**
- У нас массив объектов `data`
- `map` перебирает каждый объект
- Для каждого `item` создаем строку таблицы `<tr>`
- `key={item.id}` - используем уникальный ID из данных

**Почему лучше использовать id, а не index?**

```jsx
// Плохо
key={index}

// Хорошо
key={item.id}
```

ID из данных не меняется при сортировке/фильтрации, а index может измениться.

---

## 📝 5. Form Component - Формы

**Что это:** Форма с контролируемыми полями ввода

**За что отвечает:**
- Сбор данных от пользователя
- Валидация и обработка ввода

**Как работает:**

```jsx
const [user, setUser] = useState({
  firstName: '',
  lastName: '',
  email: ''
});

const handleChange = (event) => {
  setUser({ ...user, [event.target.name]: event.target.value });
};
```

**Объяснение:**

1. **Состояние формы:**
```jsx
const [user, setUser] = useState({ firstName: '', ... });
```
- Все поля формы в одном объекте

2. **Обработчик изменений:**
```jsx
[event.target.name]: event.target.value
```
- `event.target.name` - имя поля (например, "firstName")
- `event.target.value` - введенное значение
- `[...]` - вычисляемое свойство объекта

3. **Spread оператор:**
```jsx
{ ...user, firstName: 'Новое значение' }
```
- `...user` - копирует все поля из user
- `firstName: 'Новое'` - обновляет только firstName
- Остальные поля остаются без изменений

**Пример работы:**

```jsx
<input
  name="firstName"
  value={user.firstName}
  onChange={handleChange}
/>
```

1. Пользователь вводит текст
2. Вызывается `handleChange`
3. `event.target.name` = "firstName"
4. `event.target.value` = введенный текст
5. Обновляется state
6. React перерисовывает input с новым значением

**Предотвращение перезагрузки страницы:**

```jsx
const handleSubmit = (event) => {
  event.preventDefault();
  alert(`Hello ${user.firstName}`);
};
```

- `preventDefault()` - отменяет стандартное поведение формы
- Без этого страница перезагрузится

---

## ❓ 6. Conditional Rendering - Условный рендеринг

**Что это:** Отображение разных компонентов в зависимости от условия

**За что отвечает:**
- Показывать/скрывать элементы
- Переключение между состояниями (логин/логаут)

**Как работает:**

```jsx
const [isLoggedIn, setIsLoggedIn] = useState(false);
const username = "Adilzhan";

{isLoggedIn ? (
  <Logout onLogout={() => setIsLoggedIn(false)} username={username} />
) : (
  <Login onLogin={() => setIsLoggedIn(true)} />
)}
```

**Объяснение:**

1. **Тернарный оператор:**
```jsx
условие ? если_true : если_false
```

2. **Логика:**
- Если `isLoggedIn === true` → показываем `<Logout />`
- Если `isLoggedIn === false` → показываем `<Login />`

3. **Передача функций:**
```jsx
<Logout onLogout={() => setIsLoggedIn(false)} />
```
- Передаем функцию как prop
- Дочерний компонент может вызвать эту функцию

**В дочернем компоненте:**

```jsx
function Logout({ onLogout, username }) {
  return (
    <button onClick={onLogout}>Logout</button>
  );
}
```

- Нажатие на кнопку вызовет `onLogout`
- Который вызовет `setIsLoggedIn(false)`
- Состояние изменится → React перерисует компонент
- Теперь покажется `<Login />` вместо `<Logout />`

---

## 🌐 7. Context API - Глобальное состояние

**Что это:** Способ передать данные через дерево компонентов без props

**Проблема без Context:**

```jsx
<App>
  <Parent username="Adilzhan">
    <Child username="Adilzhan">
      <GrandChild username="Adilzhan" />
    </Child>
  </Parent>
</App>
```

Нужно передавать username через все компоненты (props drilling).

**Решение с Context:**

### 1. Создаем Context

```jsx
// AuthContext.js
const AuthContext = React.createContext('');
export default AuthContext;
```

### 2. Предоставляем значение (Provider)

```jsx
function ContextExample() {
  const [userName, setUserName] = useState('Adilzhan');

  return (
    <AuthContext.Provider value={userName}>
      <UserGreeting />
      <UserProfile />
    </AuthContext.Provider>
  );
}
```

**Объяснение:**
- `<AuthContext.Provider>` - оборачиваем компоненты
- `value={userName}` - это значение будет доступно везде внутри
- Все дочерние компоненты могут получить доступ к `userName`

### 3. Используем значение (Consumer)

```jsx
function UserGreeting() {
  const authContext = React.useContext(AuthContext);

  return <p>Welcome, {authContext}!</p>;
}
```

**Объяснение:**
- `useContext(AuthContext)` - получаем значение из контекста
- Не нужно передавать через props
- Работает на любом уровне вложенности

**Когда использовать Context?**

✅ Хорошо для:
- Авторизованный пользователь
- Тема (светлая/темная)
- Язык интерфейса
- Глобальные настройки

❌ Плохо для:
- Данные, которые часто меняются
- Данные только для нескольких компонентов

---

## 🔧 8. Custom Hook - useTitle

**Что это:** Собственный переиспользуемый хук

**За что отвечает:**
- Обновление заголовка страницы (document.title)
- Инкапсуляция логики

**Как работает:**

```jsx
// useTitle.js
function useTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
```

**Объяснение:**
- Custom hook - это просто функция
- Имя должно начинаться с "use"
- Может использовать другие хуки внутри

**Использование:**

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  
  useTitle(`You clicked ${count} times`);
  
  return <div>...</div>;
}
```

**Что происходит:**
1. При первом рендере: `useTitle` устанавливает title = "You clicked 0 times"
2. Нажали кнопку: `count` становится 1
3. Компонент перерисовывается
4. `useTitle` снова вызывается с новым значением
5. `useEffect` внутри видит что `title` изменился
6. Обновляет `document.title`

**Преимущества custom hooks:**
- Переиспользование логики
- Чистый и читаемый код
- Легко тестировать

---

## 📦 Как все это работает вместе?

### Жизненный цикл компонента:

1. **Первый рендер:**
   - React вызывает функцию компонента
   - Создаются states (useState)
   - Создаются refs (useRef)
   - Компонент рендерится в DOM
   - Выполняются effects (useEffect)

2. **Обновление (пользователь кликнул кнопку):**
   - Вызывается `setState`
   - React планирует перерисовку
   - Компонент рендерится заново
   - React сравнивает старый и новый DOM
   - Обновляет только изменения
   - Выполняются effects (если зависимости изменились)

3. **Размонтирование:**
   - Компонент удаляется со страницы
   - Выполняются cleanup функции из useEffect

### Правила хуков:

1. ✅ Вызывай только на верхнем уровне
```jsx
// Правильно
function MyComponent() {
  const [count, setCount] = useState(0);
  return <div>{count}</div>;
}

// Неправильно
function MyComponent() {
  if (condition) {
    const [count, setCount] = useState(0); // ❌
  }
}
```

2. ✅ Вызывай только в React функциях
```jsx
// Правильно - в компоненте
function MyComponent() {
  const [count, setCount] = useState(0);
}

// Правильно - в custom hook
function useCustomHook() {
  const [value, setValue] = useState(0);
}

// Неправильно
function regularFunction() {
  const [count, setCount] = useState(0); // ❌
}
```

---

## 🎓 Резюме

| Концепция | Для чего | Пример использования |
|-----------|----------|---------------------|
| **useState** | Хранить и изменять данные | Счетчик, форма, toggle |
| **useEffect** | Выполнить код после рендера | API запросы, подписки, таймеры |
| **useRef** | Доступ к DOM или хранение значений | Фокус на input, анимации |
| **useContext** | Глобальные данные без props | Пользователь, тема, язык |
| **Custom Hooks** | Переиспользование логики | Любая повторяющаяся логика |
| **map()** | Список из массива | Таблицы, списки, карточки |
| **Conditional** | Показать/скрыть | Авторизация, loading, errors |

---

**Удачи в изучении React! 🚀**





