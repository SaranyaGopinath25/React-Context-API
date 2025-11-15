import React from 'react'
import ThemeContext from '../contexts/ThemeContext';
import { useContext } from 'react';

function ThemeSwitcher() {
  const {theme, toggleTheme} = useContext(ThemeContext);
  return (
    <div>
        <p>Your theme is {theme}</p>
        <button onClick={toggleTheme}>Switch Theme</button>
        </div>
  )
}

export default ThemeSwitcher