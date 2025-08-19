import axios from "axios";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);

  const API_URL = "http://192.168.0.10:3000"; // Cambia por tu IP local

  const sendRecoveryEmail = async () => {
    try {
      await axios.post(`${API_URL}/send-code`, { email });
      Alert.alert("Código enviado a tu correo");
      setStep(2);
    } catch (err) {
      Alert.alert("Error", "No se pudo enviar el código");
    }
  };

  const resetPassword = async () => {
    try {
      await axios.post(`${API_URL}/reset-password`, { email, code, newPassword });
      Alert.alert("Contraseña cambiada con éxito");
      setStep(1);
    } catch (err) {
      Alert.alert("Error", "Código incorrecto o expirado");
    }
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      {step === 1 && (
        <>
          <Text>Recuperar contraseña</Text>
          <TextInput
            placeholder="Correo"
            value={email}
            onChangeText={setEmail}
            style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
          />
          <Button title="Enviar código" onPress={sendRecoveryEmail} />
        </>
      )}
      {step === 2 && (
        <>
          <Text>Introduce el código y tu nueva contraseña</Text>
          <TextInput
            placeholder="Código"
            value={code}
            onChangeText={setCode}
            style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
          />
          <TextInput
            placeholder="Nueva contraseña"
            value={newPassword}
            secureTextEntry
            onChangeText={setNewPassword}
            style={{ borderWidth: 1, marginVertical: 10, padding: 5 }}
          />
          <Button title="Restablecer" onPress={resetPassword} />
        </>
      )}
    </View>
  );
}
