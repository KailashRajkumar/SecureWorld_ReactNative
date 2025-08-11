import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";
import React, { useRef, useState } from "react";
import {
    Alert,
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import { db } from "../../Firebase/config";

export default function SignupForm() {
    const router = useRouter();

    // form states
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // refs to move focus
    const lastNameRef = useRef<TextInput | null>(null);
    const emailRef = useRef<TextInput | null>(null);
    const passwordRef = useRef<TextInput | null>(null);

    // email validation
    const isValidEmail = (email: string) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim().toLowerCase());

    // check if user exists
    const checkUserExists = async (emailToCheck: string) => {
        const q = query(collection(db, "users"), where("email", "==", emailToCheck));
        const snapshot = await getDocs(q);
        return !snapshot.empty;
    };


    // signup handler
    const handleSignup = async () => {
        if (!firstName || !lastName || !email || !password) {
            return Alert.alert("Error", "Please fill all fields");
        }
        if (!isValidEmail(email)) {
            return Alert.alert("Error", "Please enter a valid email address");
        }

        const emailLower = email.trim().toLowerCase();

        try {
            if (await checkUserExists(emailLower)) {
                return Alert.alert("Error", "Email already registered");
            }

            await addDoc(collection(db, "users"), {
                firstName,
                lastName,
                email: emailLower,
                createdAt: new Date(),
            });

            Alert.alert("Success", "User registered successfully");
            router.push("/login");
        } catch (err: any) {
            Alert.alert("Error", err.message || "Something went wrong");
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    contentContainerStyle={styles.container}
                    keyboardShouldPersistTaps="handled"
                >
                    <Image
                        source={require("../../assets/images/logoheader.png")}
                        style={styles.logo}
                        resizeMode="contain"
                    />

                    <Text style={styles.title}>SecureWorld Signup</Text>

                    {/* First Name */}
                    <View style={styles.field}>
                        <Text style={styles.label}>First Name</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="account" size={20} color="#666" style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                placeholder="First Name"
                                value={firstName}
                                onChangeText={setFirstName}
                                returnKeyType="next"
                                blurOnSubmit={false}
                                onSubmitEditing={() => lastNameRef.current?.focus()}
                            />
                        </View>
                    </View>

                    {/* Last Name */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Last Name</Text>
                        <View style={styles.inputWrapper}>
                            <Icon
                                name="account-outline"
                                size={20}
                                color="#666"
                                style={styles.icon}
                            />
                            <TextInput
                                ref={lastNameRef}
                                style={styles.input}
                                placeholder="Last Name"
                                value={lastName}
                                onChangeText={setLastName}
                                returnKeyType="next"
                                blurOnSubmit={false}
                                onSubmitEditing={() => emailRef.current?.focus()}
                            />
                        </View>
                    </View>

                    {/* Email */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Email</Text>
                        <View style={styles.inputWrapper}>
                            <Icon name="email" size={20} color="#666" style={styles.icon} />
                            <TextInput
                                ref={emailRef}
                                style={styles.input}
                                placeholder="Email"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                returnKeyType="next"
                                blurOnSubmit={false}
                                onSubmitEditing={() => passwordRef.current?.focus()}
                            />
                        </View>
                    </View>

                    {/* Password */}
                    <View style={styles.field}>
                        <Text style={styles.label}>Password</Text>
                        <View style={[styles.inputWrapper, { paddingRight: 45 }]}>
                            <Icon name="lock" size={20} color="#666" style={styles.icon} />
                            <TextInput
                                ref={passwordRef}
                                style={styles.input}
                                placeholder="Password"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                returnKeyType="done"
                                onSubmitEditing={Keyboard.dismiss}
                            />
                            <TouchableOpacity
                                onPress={() => setShowPassword((v) => !v)}
                                style={styles.eyeIconWrapper}
                            >
                                <Icon
                                    name={showPassword ? "eye-off" : "eye"}
                                    size={24}
                                    color="#007AFF"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
                        <Text style={styles.signupButtonText}>Sign Up</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.switchAuth}
                        onPress={() => router.push("/login")}
                    >
                        <Text style={styles.switchAuthText}>
                            Already have an account?{" "}
                            <Text style={styles.switchAuthLink}>Login</Text>
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        justifyContent: "center",
        backgroundColor: "#f2f7ff",
    },
    logo: {
        width: 150,
        height: 70,
        alignSelf: "center",
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#044aab",
        textAlign: "center",
        marginBottom: 20,
    },
    field: { marginBottom: 12 },
    label: {
        marginBottom: 6,
        fontWeight: "600",
        fontSize: 14,
        color: "#333",
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 6,
        backgroundColor: "#fff",
    },
    icon: {
        paddingHorizontal: 10,
    },
    input: {
        flex: 1,
        paddingVertical: 12,
        paddingRight: 10,
        fontSize: 16,
        color: "#000",
    },
    eyeIconWrapper: {
        position: "absolute",
        right: 10,
        padding: 4,
    },
    signupButton: {
        backgroundColor: "#044aab",
        paddingVertical: 14,
        borderRadius: 8,
        marginTop: 10,
        alignItems: "center",
    },
    signupButtonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 18,
    },
    switchAuth: {
        marginTop: 14,
        alignItems: "center",
    },
    switchAuthText: {
        fontSize: 14,
        color: "#666",
    },
    switchAuthLink: {
        color: "#044aab",
        fontWeight: "600",
    },
});
