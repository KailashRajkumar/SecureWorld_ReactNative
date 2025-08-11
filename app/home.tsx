import { SafeAreaView, StyleSheet } from "react-native";
import AddForm from "./components/AddForm";

export default function HomeScreen(  ) {
  return (
    <SafeAreaView style={styles.container}>
      <AddForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
