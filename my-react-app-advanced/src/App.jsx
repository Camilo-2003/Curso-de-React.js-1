import { useContext, createContext, useState } from "react";
import CounterWithCustomHook from "./components/CounterWithCustomHook/CounterWithCustomHook";
import CounterWithReactMemo from "./components/CounterWithReactMemo/CounterWithReactMemo";
// import Counter from './components/Counter/Counter'
import "./App.css";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("Light");
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "Light" ? "Dark" : "Light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        background: theme === "Light" ? "#FFF" : "#000",
        color: theme === "Light" ? "black" : "white",
      }}
    >
      Cambiar Tema
    </button>
  );
}

function App() {
  return (
    <>
      <ThemeProvider>
        <ThemeButton />
      </ThemeProvider>
      <CounterWithCustomHook />
      <CounterWithReactMemo />
    </>
  );
}

export default App;
