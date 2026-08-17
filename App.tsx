import { StatusBar } from "react-native";
import Home from "./src/screens/Home";

// Ele é quem descobre quais áreas são seguras no dispositivo
import { SafeAreaProvider } from "react-native-safe-area-context"

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
    <Home />
    </SafeAreaProvider>
  );
}

