import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
    title :string;
    showBack?:boolean;
}

export default function CustomHeader({title,showBack} :Props){

    return(
        <View style={styles.container}>
             <View style={styles.side}>
        {showBack && (
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color="black" />
          </Pressable>
        )}
      </View>

      {/* Center */}
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* Right (empty for balance) */}
      <View style={styles.side} />
        </View>
    )
}

const styles = StyleSheet.create({
   container: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "green",
  },

  side: {
    flex: 1,              
    justifyContent: "center",
    paddingLeft: 5,
  },
   center: {
    flex: 1,             
    alignItems: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color:"white"
  },
   backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },

})