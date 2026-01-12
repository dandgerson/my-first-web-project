# 🧠 Ключевые концепции веб-разработки

Этот файл объясняет основные концепции, используемые в проекте.

## 1. React компоненты

**Компонент** - это переиспользуемый кусок кода, который возвращает JSX (похож на HTML).

```tsx
function App() {
  return <div>Привет, мир!</div>
}
```

## 2. JSX

**JSX** - это синтаксис, который позволяет писать HTML-подобный код в JavaScript.

```tsx
// Это JSX:
<div className="container">
  <h1>Заголовок</h1>
</div>

// Компилируется в JavaScript:
React.createElement('div', { className: 'container' },
  React.createElement('h1', null, 'Заголовок')
)
```

## 3. Состояние (State)

**Состояние** - это данные компонента, которые могут изменяться. При изменении состояния компонент перерисовывается.

```tsx
const [count, setCount] = useState(0)
// count - текущее значение
// setCount - функция для изменения значения
```

## 4. Хуки (Hooks)

**Хуки** - это функции React, которые начинаются с `use`. Они позволяют использовать возможности React в функциональных компонентах.

### useState
Управление состоянием компонента:
```tsx
const [todos, setTodos] = useState([])
```

### useEffect (будет изучен позже)
Выполнение побочных эффектов (загрузка данных, подписки и т.д.)

## 5. События (Events)

Обработка действий пользователя:

```tsx
// Клик по кнопке
<button onClick={() => console.log('Клик!')}>Нажми</button>

// Изменение поля ввода
<input onChange={(e) => console.log(e.target.value)} />

// Нажатие клавиши
<input onKeyDown={(e) => {
  if (e.key === 'Enter') {
    // действие
  }
}} />
```

## 6. Массивы и методы

### map()
Создает новый массив, преобразуя каждый элемент:

```tsx
todos.map(todo => <div key={todo.id}>{todo.text}</div>)
```

### filter()
Создает новый массив с элементами, прошедшими проверку:

```tsx
todos.filter(todo => !todo.completed) // только невыполненные
```

### spread оператор (...)
Копирует массив или объект:

```tsx
const newTodos = [...todos, newTodo] // добавляет новый элемент
const updatedTodo = { ...todo, completed: true } // обновляет свойство
```

## 7. TypeScript типы

TypeScript помогает избежать ошибок, проверяя типы данных:

```tsx
interface Todo {
  id: number
  text: string
  completed: boolean
}

const todo: Todo = {
  id: 1,
  text: 'Изучить React',
  completed: false
}
```

## 8. Условный рендеринг

Отображение разного контента в зависимости от условий:

```tsx
{todos.length === 0 ? (
  <p>Список пуст</p>
) : (
  <ul>{todos.map(...)}</ul>
)}
```

## 9. CSS классы

Применение стилей через классы:

```tsx
<div className="todo-item completed">
  {/* className вместо class (это JSX) */}
</div>
```

## 10. Иммутабельность (Immutability)

В React нельзя изменять состояние напрямую. Нужно создавать новые объекты/массивы:

```tsx
// ❌ Плохо (не работает в React)
todos.push(newTodo)

// ✅ Хорошо
setTodos([...todos, newTodo])
```

## 📚 Что дальше?

Изучите эти концепции подробнее:
1. **Props** - передача данных между компонентами
2. **useEffect** - побочные эффекты
3. **useContext** - глобальное состояние
4. **Custom hooks** - создание своих хуков
5. **React Router** - навигация между страницами

---

**Совет:** Не пытайтесь запомнить все сразу. Практикуйтесь, и концепции станут понятными естественным образом!

