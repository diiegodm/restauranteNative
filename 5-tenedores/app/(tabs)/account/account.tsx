import React, {useState, useEffect, } from "react";
import { View,  } from "react-native";
import { onAuthStateChanged } from "firebase/auth";
import UserGuestScreen from "./userGuest";
import UserLoggerScreen from "./userLogger";
import {  auth } from "@/app/utils/firebase";
import Loading from "../../components/loading";






export default function AccountScreen() {

 const [login, setLogin] = useState<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setLogin(!!user);
    });
    return unsubscribe;
  }, []);

  if (login === null) {
    return <Loading isVisible={true} text="Cargando datos" />;
  }

  return (
    <View style={{ flex: 1 }}>
      {login ? <UserLoggerScreen /> : <UserGuestScreen />}
    </View>
  );
}