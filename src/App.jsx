import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import Parent from './components/Parent'
import CounterContext from './contexts/CounterContext'
import ThemeContext from './contexts/ThemeContext'
import ThemeSwitcher from './components/ThemeSwitcher'

function App() {
  const [count, setCount] = useState(0);
  const increment = () => { setCount(count+1)}

  const [theme, setTheme] = useState('dark');
  const toggleTheme = () => {
    setTheme((theme) => theme === 'dark' ? 'light' : 'dark');
  }

  return (
    <div className={theme}>
    <CounterContext.Provider value={{count, increment}}>
    <ThemeContext.Provider value={{theme, toggleTheme}}>
    <h1>Without Context</h1>
      <Parent />
      <ThemeSwitcher />
      </ThemeContext.Provider>
    </CounterContext.Provider>
    </div>
  )
}

export default App
