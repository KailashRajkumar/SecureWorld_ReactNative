import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";

export default function LoginForm() {
  const router = useRouter();

  // States
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // Backend URL replace with your IPv4 Address
  // const backendUrl = "http://192.168.0.125:5000"; 
  // const backendUrl = "https://a00eec51a2a8.ngrok-free.app"; 
  const backendUrl = "https://secureworld-backend.onrender.com"; 

  // Send OTP to email
  const sendOtp = async () => {
    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email address");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${backendUrl}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        Alert.alert("Success", "OTP sent to your email. Please check your spam folder if you don't find it");
        setIsOtpSent(true);
      } else {
        Alert.alert("Error", data.error || "Failed to send OTP");
      }
    } catch (error: any) {
      Alert.alert("Network Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP and login
  const verifyOtp = async () => {
    if (!otp.trim()) {
      Alert.alert("Error", "Please enter the OTP");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${backendUrl}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), otp: otp.trim() }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        Alert.alert("Success", "Logged in successfully");
        router.push("/home");
      } else {
        Alert.alert("Error", data.error || "Invalid OTP");
      }
    } catch (error: any) {
      Alert.alert("Network Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
    >
      <View>
        <Text style={styles.title}>Login with Email OTP</Text>

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          editable={!isOtpSent}
        />

        {isOtpSent && (
          <>
            <Text style={styles.label}>Enter OTP</Text>
            <TextInput
              style={styles.input}
              placeholder="6-digit OTP"
              keyboardType="number-pad"
              value={otp}
              onChangeText={setOtp}
              maxLength={6}
            />
            <TouchableOpacity
              style={[styles.button, loading && styles.disabledButton]}
              onPress={verifyOtp}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? "Verifying..." : "Verify OTP"}
              </Text>
            </TouchableOpacity>
          </>
        )}

        {!isOtpSent && (
          <TouchableOpacity
            style={[styles.button, loading && styles.disabledButton]}
            onPress={sendOtp}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Sending..." : "Send OTP"}
            </Text>
          </TouchableOpacity>
        )}

        {/* Signup navigation */}
        {!isOtpSent && (
          <TouchableOpacity
            onPress={() => router.push("/signup")}
            style={styles.signupContainer}
          >
            <Text style={styles.signupText}>
              Don't have an account? <Text style={styles.signupLink}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f2f7ff" },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
    color: "#044aab",
  },
  label: {
    fontWeight: "600",
    marginBottom: 6,
    fontSize: 16,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    fontSize: 18,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#044aab",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  disabledButton: {
    backgroundColor: "#7a9edb",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  signupContainer: {
    marginTop: 24,
    alignItems: "center",
  },
  signupText: {
    color: "#444",
    fontSize: 14,
  },
  signupLink: {
    color: "#044aab",
    fontWeight: "700",
  },
});
