import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Вызываем твой компонент TodoList */}
      <TodoList />
    </div>
  );
}

export default App;