import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Email không hợp lệ").required("Bắt buộc"),
  password: Yup.string().min(6, "Ít nhất 6 ký tự").required("Bắt buộc"),
});

export default function LoginScreen() {
  const router = useRouter();
  const [showPass, setShowPass] = useState(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={styles.outer}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Personal Task Manager</Text>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              await AsyncStorage.setItem("@session", JSON.stringify({ isLoggedIn: true, email: values.email }));
              setSubmitting(false);
              router.replace("/task"); // CHỈNH: route tương ứng file app/task.tsx
            } catch (e) {
              setSubmitting(false);
              console.warn(e);
            }
          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
            <View style={{ width: "100%", maxWidth: 420 }}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
                value={values.email}
              />
              {errors.email && touched.email && <Text style={styles.error}>{errors.email}</Text>}

              <Text style={styles.label}>Password</Text>
              <View style={{ position: "relative" }}>
                <TextInput
                  placeholder="••••••"
                  secureTextEntry={!showPass}
                  style={styles.input}
                  onChangeText={handleChange("password")}
                  onBlur={handleBlur("password")}
                  value={values.password}
                />
                <TouchableOpacity style={styles.toggle} onPress={() => setShowPass((p) => !p)}>
                  <Text>{showPass ? "Hide" : "Show"}</Text>
                </TouchableOpacity>
              </View>
              {errors.password && touched.password && <Text style={styles.error}>{errors.password}</Text>}

              <Button title={isSubmitting ? "Đang..." : "Login"} onPress={handleSubmit as any} />
            </View>
          )}
        </Formik>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, alignItems: "center", justifyContent: "center" },
  container: { width: "92%", maxWidth: 480, alignItems: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },
  label: { marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 6, marginBottom: 8, backgroundColor: "#fff" },
  error: { color: "red", marginBottom: 8 },
  toggle: { position: "absolute", right: 12, top: 10 },
});
