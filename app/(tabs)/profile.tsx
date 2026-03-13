import CustomHeader from "@/components/CustomHeader";
import ScreenLayout from "@/components/ScreenLayout";
import { Text, View , StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Profile(){
    return(
        <ScreenLayout title="Profile" showBack>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>
                 Profile
            </Text>
        </ScreenLayout>
    )
}

const styles = StyleSheet.create({

})