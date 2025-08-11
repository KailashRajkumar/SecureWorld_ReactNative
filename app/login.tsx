import { SafeAreaView, StyleSheet } from "react-native";
import LoginForm from "./components/LoginForm";

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <LoginForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
