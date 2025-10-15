import React from "react";
import { View, ActivityIndicator, StyleSheet, Text  } from "react-native";
import { Overlay } from "react-native-elements";

export default function Loading(props) {
    const { isVisible, text } = props;
    return (
        <Overlay 
        isVisible={isVisible} 
        windowBackgroundColor="rgba(0, 0, 0, 0.5)"
        overlayBackgroundColor="transparent"
        overlayStyle={styles.overlay} 
        >
            <View style={styles.view}>
                <ActivityIndicator size="large" color="#00a680" />
                {text && <Text style={styles.text}>{text}</Text>}
            </View>
        </Overlay>
    );
}
const styles = StyleSheet.create({
    overlay: {
        width: 200,
        height: 100,
        backgroundColor: "#fff",
        borderColor: "#00a680",
        borderWidth: 2,     
        borderRadius: 10,
    },
    view: {
        flex: 1,    
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        color: "#00a680",   
        textTransform: "uppercase",
        marginTop: 10,
        fontSize: 15,
        fontWeight: "bold",
    },
});


