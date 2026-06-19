import { ThemeProvider } from "./contexts/ThemeContext";
import LoginPage from "./components/pages/LoginPage";

function App() {
  return (
    <ThemeProvider>
      <LoginPage />
    </ThemeProvider>
  );
}

export default App;