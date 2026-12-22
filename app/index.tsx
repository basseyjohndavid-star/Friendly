import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import SignupScreen from "../components/SignupScreen";

export default function App() {
  return (
    <NavigationContainer>
      <SignupScreen />
      <StatusBar style="default" />
    </NavigationContainer>
  );
}
