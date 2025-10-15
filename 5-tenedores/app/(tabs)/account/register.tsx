import React, {useRef} from "react";
import { Image, ScrollView, StyleSheet } from "react-native";
import Toast from "react-native-easy-toast";
import RegisterFrom from "../../components/acoount/registerAcoount";




export default function RegisterScreen() {

  const toastRef = useRef(null);
 ;
  return (
    <ScrollView  keyboardShouldPersistTaps="handled">
      <Image
        source={require("../../../assets/images/icon/b6815468383b3d9db0bd11da112e722b.jpg")}
        style={styles.image}
        resizeMode="contain"
      />

      <RegisterFrom toastRef={toastRef} />
      <Toast ref={toastRef} position="center" opacity={0.9} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({

 
  image: {
    height: 200,
    width: "100%",
    marginBottom: 40,
    marginTop: 25,
  },
    inputForm: {
    width: "90%",  
    maxWidth: 400,
    marginTop: 10,
  },
});