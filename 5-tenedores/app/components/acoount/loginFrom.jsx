import { isEmpty } from "lodash";
import React, { useState, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { Button, Icon, Input } from "react-native-elements";
import Toast from "react-native-easy-toast";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../utils/firebase";
import { router } from "expo-router";
import validationEmail from "../../utils/validations";

export default function LoginForm() {
  const toastRef = useRef(null);

  const [formData, setFormData] = useState(defaultFormValue());
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🧠 Maneja los cambios en los inputs
    const onChange = (e, type) => {
      setFormData({ ...formData, [type]: e.nativeEvent.text });
    };

  // 🚀 Login
  const onSubmit = async () => {
    if (isEmpty(formData.email) || isEmpty(formData.password)) {
      toastRef.current?.show("Todos los campos son obligatorios", 2000);
    } else if (!validationEmail(formData.email)) {
      toastRef.current?.show("El email no es válido", 2000);
    } else {
      setLoading(true);
      try {
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
        toastRef.current?.show("✅ Inicio de sesión exitoso", 2000);
        router.replace("/account/userLogger"); // 🔁 redirige al usuario logeado
      } catch (error) {
        console.log(error);
        if (error?.code === "auth/invalid-credential") {
          toastRef.current?.show("Correo o contraseña incorrectos", 2000);
        } else {
          toastRef.current?.show("Error al iniciar sesión", 2000);
        }
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <View style={styles.formContainer}>
      <Input
        placeholder="Correo electrónico"
        containerStyle={styles.inputForm}
        onChange={(e) => onChange(e, "email")}
        rightIcon={<Icon type="material-community" name="at" color="gray" size={24} />}
        keyboardType="email-address"
      />

      <Input
        placeholder="Contraseña"
        containerStyle={styles.inputForm}
        onChange={(e) => onChange(e, "password")}
        rightIcon={
          <Icon
            type="material-community"
            name={showPassword ? "eye-off" : "eye"}
            color="gray"
            size={24}
            onPress={() => setShowPassword(!showPassword)}
          />
        }
        secureTextEntry={!showPassword}
      />

      <Button
        title={loading ? "Cargando..." : "Iniciar sesión"}
        onPress={onSubmit}
        buttonStyle={styles.btnLogin}
      />

      <Toast ref={toastRef} position="center" opacity={0.9} />
    </View>
  );
}

// 🔧 Valores iniciales
function defaultFormValue() {
  return {
    email: "",
    password: "",
  };
}

// 🎨 Estilos
const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  inputForm: {
    width: "80%",
    marginTop: 10,
  },
  btnLogin: {
    marginTop: 20,
    paddingHorizontal: 20,
    width: "80%",
    backgroundColor: "#00a680",
  },
});
