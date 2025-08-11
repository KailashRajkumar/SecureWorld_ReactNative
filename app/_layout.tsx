import React from "react";
import { Stack } from "expo-router";
import { SafeAreaView, StyleSheet, View, Text, StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#044aab"
        animated={true}
      />
      <View style={styles.header}>
        <Text style={styles.headerText}>SecureWorld</Text>
      </View>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#f2f7ff" },
        }}
      />
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 SecureWorld</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#044aab",
  },
  header: {
    paddingVertical: 15,
    alignItems: "center",
    backgroundColor: "#044aab",
    borderBottomWidth: 1,
    borderBottomColor: "#033a8b",
  },
  headerText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
  footer: {
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#044aab",
    borderTopWidth: 1,
    borderTopColor: "#033a8b",
  },
  footerText: {
    color: "#fff",
    fontSize: 14,
  },
});
