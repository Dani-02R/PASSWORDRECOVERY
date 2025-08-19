import axios from "axios";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Importa la imagen (ajusta la ruta si es necesario)
const emailImage = require("../assets/images/recovery-email.png");

export default function RequestCodeScreen() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const sendCode = async () => {
    if (!email) {
      Alert.alert("Error", "Debes ingresar un correo electrónico 📧");
      return;
    }

    try {
      await axios.post("http://192.168.0.13:3000/send-code", { email });

      Alert.alert("Código enviado ✅📧", "Revisa tu correo electrónico");

      // 🔥 Pasamos el email como parámetro en la navegación
      router.push({
        pathname: "/recovery/request-password",
        params: { email },
      });
    } catch (err) {
      let errorMsg = "No se pudo enviar el código ❌📧";
      if (axios.isAxiosError(err) && err.response?.data?.error) {
        errorMsg = err.response.data.error;
      } else if (err instanceof Error) {
        errorMsg = err.message;
      }
      Alert.alert("Error", errorMsg);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>LOOKATION</Text>

      <Image source={emailImage} style={styles.image} resizeMode="contain" />

      <Text style={styles.subtitle}>
        Ingresa tu e-mail para recuperar contraseña
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        placeholderTextColor="#999"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={styles.button} onPress={sendCode}>
        <Text style={styles.buttonText}>ENVIAR CÓDIGO</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1573E3",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  logo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 30,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  subtitle: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "white",
    borderRadius: 25,
    width: "100%",
    paddingVertical: 12,
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#0D5EC0",
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 40,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
