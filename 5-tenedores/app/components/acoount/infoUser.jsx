import react from "react";
import { View, Text, StyleSheet } from "react-native";
import { Avatar } from "react-native-elements";





export default function InfoUser(props) {
    const {userInfo} = props;
    


    return (
        <View style={styles.viewUserInfo}>
            
            <Avatar
                size="large"
                rounded
                showEditButton
                containerStyle={styles.userInfoAvatar}
               Accessory
            />
            <Avatar.Accessory size={23} />
        </View>
    )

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
})



