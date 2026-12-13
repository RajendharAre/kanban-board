import { Board } from './components/Board';
import { ThemeToggle } from './components/ThemeToggle';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Board</h1>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>
      <main>
        <Board />
      </main>
    </div>
  );
}
