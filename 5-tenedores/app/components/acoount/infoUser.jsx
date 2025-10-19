import React, { useState } from "react";
import { View, Text, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { Avatar } from "react-native-elements";
import * as ImagePicker from "expo-image-picker";
import { auth } from "../../utils/firebase";
import { updateProfile } from "firebase/auth";

export default function InfoUser({ userInfo }) {
  const [uploading, setUploading] = useState(false);

  const handleChangePhoto = async () => {
    try {
      // ✅ Pedir permiso para acceder a la galería
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (permissionResult.status !== "granted") {
        Alert.alert("Permiso denegado", "Necesitas dar acceso a tus fotos.");
        return;
      }

      // ✅ Seleccionar imagen
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) return;

      const image = result.assets[0];
      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Error", "No hay usuario logeado.");
        return;
      }

      setUploading(true);

      // ✅ Subir imagen a Cloudinary
      const CLOUD_NAME = "dpyzjwmiw"; // 👈 tu Cloudinary Cloud Name real
      const UPLOAD_PRESET = "unsigned_preset"; // 

      const formData = new FormData();
      formData.append("file", {
        uri: image.uri,
        type: "image/jpeg",
        name: "avatar.jpg",
      });
      formData.append("upload_preset", UPLOAD_PRESET);
      formData.append("cloud_name", CLOUD_NAME);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      const resultCloud = await response.json();
      console.log("📸 Respuesta Cloudinary:", resultCloud);

      if (!resultCloud.secure_url) {
        throw new Error(
          resultCloud.error?.message || "No se obtuvo URL de Cloudinary."
        );
      }

      // ✅ Actualizar perfil del usuario en Firebase
      await updateProfile(user, {
        photoURL: resultCloud.secure_url,
      });

      Alert.alert("Éxito", "Tu foto de perfil fue actualizada correctamente.");
    } catch (error) {
      console.error("Error subiendo imagen:", error);
      Alert.alert("Error", "No se pudo subir la imagen.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={styles.viewUserInfo}>
      <Avatar
        size="large"
        rounded
        source={
          userInfo?.photoURL
            ? { uri: userInfo.photoURL }
            : require("../../../assets/images/img/default.avif")
        }
        containerStyle={styles.userInfoAvatar}
      >
        <Avatar.Accessory
          size={26}
          onPress={handleChangePhoto}
          disabled={uploading}
        />
      </Avatar>

      {uploading && (
        <ActivityIndicator
          size="small"
          color="#000"
          style={{ marginLeft: 10 }}
        />
      )}

      <View>
        <Text style={styles.displayName}>
          {userInfo?.displayName || "Anónimo"}
        </Text>
        <Text style={styles.emailText}>
          {userInfo?.email || "Social login"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  viewUserInfo: {
    flexDirection: "row",
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 30,
    paddingBottom: 30,
  },
  userInfoAvatar: {
    backgroundColor: "#858585ff",
    marginRight: 20,
  },
  displayName: {
    fontWeight: "bold",
    fontSize: 18,
  },
  emailText: {
    color: "#777",
    marginTop: 4,
  },
});
