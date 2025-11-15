# 📚 Ответы на вопросы из книги "Full Stack Development with Spring Boot 3 and React"

## Глава 8: Getting Started with React

### 1. Что такое React компонент?

React компонент - это независимый, переиспользуемый блок кода, который возвращает JSX. Компоненты являются строительными блоками React приложения. Они могут быть созданы как функции или классы (функциональные компоненты - современный подход).

**Пример:**
```jsx
function Welcome() {
  return <h1>Hello React</h1>;
}
```

---

### 2. Что такое state и props?

**State (состояние):**
- Внутренние данные компонента
- Изменяемые через setState функцию
- Создаются через useState hook
- Изменение state вызывает перерисовку компонента
- Область видимости - только внутри компонента

**Props (свойства):**
- Данные, передаваемые от родительского компонента к дочернему
- Неизменяемые (immutable)
- Читаются как параметры функции
- Могут содержать любые данные (строки, числа, объекты, функции)

**Пример:**
```jsx
// State
const [count, setCount] = useState(0);

// Props
<Counter userName="Adilzhan" initialValue={0} />
```

---

### 3. Как данные передаются в React приложении?

Данные в React передаются **однонаправленно сверху вниз** (top-down data flow) через props от родительского компонента к дочернему.

```
Parent Component (имеет данные)
    ↓ передает через props
Child Component (получает данные)
```

Чтобы передать данные "вверх", родитель передает callback функцию через props, которую дочерний компонент может вызвать с данными.

---

### 4. В чем разница между stateless и stateful компонентами?

**Stateless (без состояния):**
- Не имеют собственного state
- Только принимают props
- Всегда возвращают одинаковый результат для одинаковых props
- Pure components (чистые функции)
- Легко тестировать
- Можно оптимизировать с React.memo()

**Stateful (с состоянием):**
- Имеют собственный state
- Могут изменять свои данные
- Результат зависит от внутреннего состояния
- Более сложная логика

**Пример Stateless:**
```jsx
function Greeting({ name }) {
  return <h1>Hello {name}</h1>;
}
```

**Пример Stateful:**
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return <div>{count}</div>;
}
```

---

### 5. Что такое JSX?

**JSX (JavaScript XML)** - синтаксическое расширение JavaScript, которое позволяет писать HTML-подобный код внутри JavaScript.

**Особенности:**
- Компилируется в обычный JavaScript с помощью Babel
- Предотвращает XSS атаки (все значения экранируются)
- Можно использовать JavaScript выражения в {}
- Использует camelCase для атрибутов (className вместо class)
- Требует закрывающие теги

**Пример:**
```jsx
const name = "Adilzhan";
const element = <h1>Hello {name}</h1>;

// Babel компилирует в:
const element = React.createElement('h1', null, 'Hello ', name);
```

---

### 6. Как называются React hooks?

Все React hooks начинаются с префикса **"use"**:

**Встроенные hooks:**
- `useState` - управление состоянием
- `useEffect` - побочные эффекты
- `useContext` - доступ к контексту
- `useRef` - ссылки на DOM / хранение значений
- `useReducer` - сложное состояние
- `useMemo` - мемоизация значений
- `useCallback` - мемоизация функций
- `useLayoutEffect` - синхронные эффекты

**Custom hooks:**
```jsx
useTitle      // ✅ правильно
useForm       // ✅ правильно
useLocalStorage // ✅ правильно
fetchData     // ❌ неправильно
getData       // ❌ неправильно
```

**Правило:** Любая функция, которая использует другие hooks внутри, должна начинаться с "use".

---

### 7. Как работает Context?

Context API позволяет передавать данные через дерево компонентов без необходимости передавать props на каждом уровне (избегает props drilling).

**Три шага использования:**

**1. Создать Context:**
```jsx
const AuthContext = React.createContext(defaultValue);
```

**2. Предоставить значение через Provider:**
```jsx
<AuthContext.Provider value={userName}>
  <ChildComponents />
</AuthContext.Provider>
```

**3. Использовать значение через useContext:**
```jsx
function ChildComponent() {
  const userName = useContext(AuthContext);
  return <p>Welcome {userName}</p>;
}
```

**Когда использовать:**
- Глобальные данные (пользователь, тема, язык)
- Данные нужны многим компонентам на разных уровнях
- Избежание props drilling

**Когда НЕ использовать:**
- Часто меняющиеся данные (проблемы с производительностью)
- Данные нужны только 2-3 компонентам
- Простая передача props достаточна

---

## Глава 9: TypeScript с React

### Что добавилось в проект?

✅ **TypeScript установлен и настроен**
- Все компоненты конвертированы в `.tsx`
- Все хуки и утилиты в `.ts`
- Настроен `tsconfig.json`

### Основные концепции TypeScript в React:

#### 1. Типизация useState

```typescript
// Простые типы
const [count, setCount] = useState<number>(0);
const [name, setName] = useState<string>('Adilzhan');
const [isOpen, setIsOpen] = useState<boolean>(false);

// Объект с interface
interface User {
  firstName: string;
  lastName: string;
  email: string;
}

const [user, setUser] = useState<User>({
  firstName: '',
  lastName: '',
  email: ''
});
```

#### 2. Типизация Props

```typescript
// Простые props
interface GreetingProps {
  name: string;
  age: number;
}

function Greeting({ name, age }: GreetingProps) {
  return <h1>Hello {name}, you are {age}</h1>;
}

// Props с функциями
interface LoginProps {
  onLogin: () => void;
  onError: (error: string) => void;
}

function Login({ onLogin, onError }: LoginProps) {
  return <button onClick={onLogin}>Login</button>;
}
```

#### 3. Типизация событий

```typescript
// Input события
const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
  console.log(event.target.value);
};

// Form события
const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
};

// Button события
const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
  console.log('Clicked');
};
```

#### 4. Interface для данных

```typescript
// Простой interface
interface Car {
  id: number;
  brand: string;
  model: string;
}

// Использование
const cars: Car[] = [
  { id: 1, brand: 'Ford', model: 'Mustang' }
];

// Interface с optional полями
interface User {
  id: number;
  name: string;
  email?: string; // optional
  age?: number;   // optional
}
```

#### 5. Типизация useRef

```typescript
// Для DOM элементов
const inputRef = useRef<HTMLInputElement>(null);

// Использование
const focusInput = () => {
  inputRef.current?.focus(); // ? - optional chaining
};

// Для хранения значений
const renderCount = useRef<number>(0);
```

#### 6. Типизация Context

```typescript
// Создание context с типом
const AuthContext = createContext<string>('');

// Использование
function MyComponent() {
  const userName = useContext(AuthContext); // тип string
  return <p>{userName}</p>;
}
```

### Преимущества TypeScript:

✅ **Ловит ошибки до запуска**
- TypeScript проверяет типы во время написания кода
- Предотвращает типичные ошибки
- Экономит время на отладку

✅ **Автодополнение в IDE**
- TypeScript знает все свойства объектов
- Подсказки по методам
- Автоимпорты

✅ **Документация в коде**
- Interface описывает структуру данных
- Сразу понятно что принимает функция
- Легче поддерживать проект

✅ **Рефакторинг безопаснее**
- TypeScript покажет все места где нужны изменения
- Невозможно забыть обновить что-то

### Типичные ошибки и решения:

**1. Type 'string' is not assignable to type 'number'**
```typescript
// ❌ Неправильно
const [age, setAge] = useState<number>(0);
setAge("25"); // Ошибка!

// ✅ Правильно
setAge(25);
// или
setAge(Number("25"));
```

**2. Property does not exist on type**
```typescript
// ❌ Неправильно
const user = { name: "Adilzhan" };
console.log(user.age); // Ошибка!

// ✅ Правильно - определи interface
interface User {
  name: string;
  age?: number; // optional
}

const user: User = { name: "Adilzhan" };
console.log(user.age); // undefined, но без ошибки
```

**3. Object is possibly 'null'**
```typescript
// ❌ Неправильно
inputRef.current.focus(); // Ошибка!

// ✅ Правильно - используй optional chaining
inputRef.current?.focus();

// или проверку
if (inputRef.current) {
  inputRef.current.focus();
}
```

---


