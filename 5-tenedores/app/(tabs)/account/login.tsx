import React from "react";
import { StyleSheet, ScrollView, Image, View, Text } from "react-native";
import { Divider } from "react-native-elements";
import { useRouter } from "expo-router";
import LoginFrom from "../../components/acoount/loginFrom";

export default function LoginScreen() {
   
    return (
        <ScrollView>
            <Image
                source={require("../../../assets/images/icon/b6815468383b3d9db0bd11da112e722b.jpg")}
                resizeMode="contain"
                style={styles.logo}
            />
            <View style={styles.ViewContainer}>
                ,<LoginFrom />
                <CreateAccount />
            </View>
            <Divider style={styles.divider} />
            <Text style={styles.textRegister} >Redes Sociales</Text>
        </ScrollView>
    );
}

function CreateAccount() {
    const Router = useRouter();
    return (
        <Text style={styles.textRegister}>
            aun no tienes ceunta? {" "}
            <Text style={styles.btn}
                onPress={() => Router.push("/account/register")}

            >Registrate
            </Text>
        </Text>
    );
}

const styles = StyleSheet.create({
    logo: {
        width: "100%",
        height: 150,
        marginTop: 20,
        marginBottom: 20,
    },
    text: {
        fontSize: 20,
        color: "white",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
    },
    ViewContainer: {
        marginRight: 40,
        marginLeft: 40,

    },
    textRegister: {
        marginTop: 15,
        marginLeft: 10,
        marginRight: 10,
        color: "white",
        textAlign: "center",
    },
    btn: {
        fontWeight: "bold",
        color: "#00a800",
    },
    divider: {
        margin: 40,
        backgroundColor: "#00a800",
        marginBottom: 40,
        height: 1,
        marginTop: 40,
        marginRight: 40,
        marginLeft: 40,

    }

});
