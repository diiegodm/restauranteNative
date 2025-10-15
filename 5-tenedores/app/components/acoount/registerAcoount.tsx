import { isEmpty } from "lodash";
import React, { useState } from "react";
import Loading from "../loading";
import { StyleSheet, View } from "react-native";
import Toast from "react-native-easy-toast";
import { Button, Icon, Input } from "react-native-elements";
import { auth, createUserWithEmailAndPassword } from "../../utils/firebase";
import validationEmail from "../../utils/validations";
import { router } from "expo-router";



type Props = {
  toastRef: React.RefObject<Toast | null>;
};

export default function RegisterForm({ toastRef }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [formData, setFormData] = useState(defaultFormValue());
  const [loading, setLoading] = useState(false);

 const onSubmit = async () => {
  if (
    isEmpty(formData.email) ||
    isEmpty(formData.password) ||
    isEmpty(formData.repeatPassword)
  ) {
    toastRef.current?.show("Todos los campos son obligatorios", 2000);
  } else if (!validationEmail(formData.email)) {
    toastRef.current?.show("El email no es correcto", 2000);
  } else if (formData.password !== formData.repeatPassword) {
    toastRef.current?.show("Las contraseñas deben coincidir", 2000);
  } else if (formData.password.length < 6) {
    toastRef.current?.show("La contraseña debe tener al menos 6 caracteres", 2000);
  } else {
    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      toastRef.current?.show("✅ Cuenta creada correctamente", 2000);
      console.log("Usuario registrado correctamente");
      setLoading(false);
      router.replace("/account/userLogger");
    } catch (error) {
      console.log(error);
      setLoading(false);
      toastRef.current?.show("Error al crear la cuenta, inténtelo más tarde", 2000);

    }
  }
};


  const onChange = (e: any, type: string) => {
    setFormData({ ...formData, [type]: e.nativeEvent.text });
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

      <Input
        placeholder="Repetir contraseña"
        containerStyle={styles.inputForm}
        onChange={(e) => onChange(e, "repeatPassword")}
        rightIcon={
          <Icon
            type="material-community"
            name={showRepeatPassword ? "eye-off" : "eye"}
            color="gray"
            size={24}
            onPress={() => setShowRepeatPassword(!showRepeatPassword)}
          />
        }
        secureTextEntry={!showRepeatPassword}
      />

      <Button
        title="Unirse"
        containerStyle={styles.inputForm}
        buttonStyle={{ backgroundColor: "#00a680" }}
        onPress={onSubmit}
      />

      <Loading isVisible={loading} text="Creando cuenta" />
    </View>
  );
}

function defaultFormValue() {
  return {
    email: "",
    password: "",
    repeatPassword: "",
  };
}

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
});
