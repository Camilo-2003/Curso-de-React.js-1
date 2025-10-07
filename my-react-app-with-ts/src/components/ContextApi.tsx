import React, { useContext, createContext, useState } from "react";

type ThemeContextType = {
    theme: string;
    toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType>({ theme: "Light", toggleTheme: () => {} });

function ThemeProvider({ children }: { children: React.ReactNode}): React.ReactNode {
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
    </>
  );
}

export default App;
