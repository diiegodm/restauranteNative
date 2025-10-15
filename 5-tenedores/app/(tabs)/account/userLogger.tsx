import { router } from "expo-router";
import { signOut } from "firebase/auth";
import React,{useEffect, useState} from "react";
import { Button,  } from "react-native-elements";
import {StyleSheet, Text, View} from "react-native";
import { auth } from "../../utils/firebase";
import Toast from "react-native-easy-toast";
import Loading from "../../components/loading";
import InfoUser from "../../components/acoount/infoUser"


export default function UserLoggerScreen() {

 const toastRef = React.useRef<Toast>(null);
  const [loadingText, setLoadingText] = useState("");
  const [userInfo, setUserInfo] = useState<any>(null);



//hacer la peticion que devuelva el usuario logeado
 useEffect(() => {

 const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        //  Usuario autenticado
        console.log("Usuario logueado:", user);
        setUserInfo(user);
      } else {
        // 🚪 No hay sesión: redirigimos al login
        console.log("No hay usuario logueado");
        router.replace("/account/login");
      }});
 }, []);



// cerrar sesión
  const handleLogout = async () => {
    try {
      await signOut(auth); //  cerrar sesión en Firebase
      router.replace("/account/login"); //  redirige al login
    } catch (error) {
      console.log("Error al cerrar sesión:", error);
    }
  };
// interfaz
  return (
    <View style={styles.viewInfo}>
     
      <InfoUser userInfo={userInfo} />

      <Text >Account options</Text>
      <Button title="Cerrar sesión" 
      buttonStyle={styles.btnstile}
      onPress={handleLogout} />
      <Toast ref={toastRef} position="center" opacity={0.9} />
      <Loading isVisible={loadingText} text={setLoadingText} />
      
    </View>
  );
}

const styles = StyleSheet.create({
  viewInfo: {
    minHeight: "100%",
    backgroundColor: "#f2f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 18,
    marginBottom: 20,
  },
  btnstile : {
    marginTop: 20,
    paddingHorizontal: 20,
    width: "100%",
    backgroundColor: "#00a680",
    borderRadius: 10,

  }
});