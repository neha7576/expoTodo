import { View, Text, StyleSheet, Pressable  , Image } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Index(){
    return(
         <SafeAreaView style = {styles.container}>
                <View style={styles.topSection}>
                      <Image  source={require("../assets/images/intro.jpg")}  style={styles.image}
                    resizeMode="contain"/> 
                </View>
              <View style={styles.middleSection}>
                    <Text style={styles.title}> Welcome to Task Managment</Text>
                     <Text style={styles.subtitle}>A workplace to over 10 millon influncer around to the global of the word.We all here to manage our task.</Text>
                     </View>
                     <View style={styles.bottomSection}>
            <Pressable style={styles.button} 
                onPress={() => router.replace("/(tabs)")}

            >
                <Text style={styles.buttonText}>Get Started</Text>
            </Pressable>
              </View>
           
        </SafeAreaView>
    )

}


const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "flex-start",
          backgroundColor: "#fff",
       // alignItems: "center",
    },
    topSection:{
       // flex:1
    },
    middleSection:{
       // flex:1,
        justifyContent:"center",
        alignItems:"center",
        marginTop:20

    },
    bottomSection:{
       // flex:1
       marginTop:"auto",
       
       alignItems:"flex-end"
    },
      image: {
    width: "100%",
    height: 300,
  resizeMode: "cover",
  },
    title: {
        fontSize: 24,
        marginBottom: 10,
        fontWeight:"bold"
    },
    subtitle : {
        fontSize:16,
        textAlign:"center"

    },
    button: {
        backgroundColor: "green",
        padding: 15,
        borderRadius: 8,
        width:100,
        marginEnd:20
    },
    buttonText: {
        color: "white",
    },
})