import { useState } from 'react'
import './App.css'

// Тип для задачи (TypeScript помогает избежать ошибок)
interface Todo {
  id: number
  text: string
  completed: boolean
}

function App() {
  // useState - это React хук для управления состоянием компонента
  // Состояние - это данные, которые могут изменяться и перерисовывать компонент
  const [todos, setTodos] = useState<Todo[]>([])
  const [inputValue, setInputValue] = useState('')

  // Функция для добавления новой задачи
  const addTodo = () => {
    if (inputValue.trim() === '') return // Проверка на пустую строку

    // Создаем новую задачу с уникальным ID
    const newTodo: Todo = {
      id: Date.now(), // Используем текущее время как ID
      text: inputValue,
      completed: false,
    }

    // Обновляем состояние, добавляя новую задачу
    // setTodos создает новый массив (не изменяет старый - это важно!)
    setTodos([...todos, newTodo])
    setInputValue('') // Очищаем поле ввода
  }

  // Функция для удаления задачи
  const deleteTodo = (id: number) => {
    // Фильтруем массив, оставляя только задачи с другим ID
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Функция для переключения статуса выполнения задачи
  const toggleTodo = (id: number) => {
    // Создаем новый массив с обновленной задачей
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // Подсчет выполненных задач
  const completedCount = todos.filter(todo => todo.completed).length
  const totalCount = todos.length

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📝 Мой первый Todo List</h1>
          <p className="subtitle">Изучаем основы веб-разработки</p>
        </header>

        {/* Форма для добавления новой задачи */}
        <div className="input-section">
          <input
            type="text"
            className="todo-input"
            placeholder="Введите новую задачу..."
            value={inputValue}
            // onChange - обработчик события изменения поля ввода
            onChange={(e) => setInputValue(e.target.value)}
            // onKeyDown - обработчик нажатия клавиши
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                addTodo()
              }
            }}
          />
          <button className="add-button" onClick={addTodo}>
            Добавить
          </button>
        </div>

        {/* Статистика */}
        {totalCount > 0 && (
          <div className="stats">
            <span>
              Выполнено: {completedCount} из {totalCount}
            </span>
            {completedCount === totalCount && totalCount > 0 && (
              <span className="success">🎉 Все задачи выполнены!</span>
            )}
          </div>
        )}

        {/* Список задач */}
        <div className="todos-list">
          {todos.length === 0 ? (
            <div className="empty-state">
              <p>📋 Список задач пуст</p>
              <p className="hint">Добавьте свою первую задачу выше!</p>
            </div>
          ) : (
            todos.map((todo) => (
              // key - обязательный атрибут для элементов списка в React
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                <span className="todo-text">{todo.text}</span>
                <button
                  className="delete-button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="Удалить задачу"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
