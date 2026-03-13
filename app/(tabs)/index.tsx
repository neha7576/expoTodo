import { View, Text, StyleSheet, Pressable, FlatList, ActivityIndicator } from "react-native";
import { useCallback, useEffect, useState } from "react";
import {  router, useFocusEffect } from "expo-router";
import ScreenLayout from "@/components/ScreenLayout";
import { LinearGradient } from "expo-linear-gradient";
import TaskItem from "@/components/TaskItem";
import { getTodos } from "@/api/todoApi";

export default function HomeScreen() {
   const completed = 70;

     const [todos, setTodos] = useState<any[]>([]);
const [loading, setLoading] = useState(true);
  const loadTodos = async () => {
    try {
         setLoading(true);
      const data = await getTodos();
      setTodos(data);
    } catch (error) {
      console.log(error);
    }finally {
    setLoading(false);
  }
  };

  useFocusEffect(
  useCallback(() => {
    loadTodos();
  }, [])
);
 
if (loading) {
  return <ActivityIndicator size="large" />;
}
  return (
     <ScreenLayout title="Home" showBack ={false}>
      
     
        <LinearGradient start={{ x: 0, y: 0 }}
end={{ x: 1, y: 0 }} colors={["#73c075ff", "#7aec80ff"]} style={styles.card}>
      <Text style={styles.text}>Today's progress summery</Text>
      <Text style={styles.subText}>10 Tasks</Text>
         <View style={styles.row}>
        <Text style={styles.percentText}>{completed}% Completed</Text>
        <Text style={styles.percentText}>
          {100 - completed}% Remaining
        </Text>
      </View>

    
      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${completed}%` },
          ]}
        />
      </View>
    </LinearGradient>

     <View style={styles.row}>
      <Text style={styles.title}>Today's Task</Text>
      <Pressable onPress={()=>router.push("/tasks")}>
           <Text style={styles.subTitle}>See All</Text>
      </Pressable>
     
    </View>
        {loading ? (  <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
    <ActivityIndicator size="large" />
  </View>) : (
   <FlatList 
   showsVerticalScrollIndicator={false}
    contentContainerStyle={{ paddingHorizontal: 10 }}
        data={todos}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TaskItem
            title={item.title}
            subtitle={item.description}
          />
        )}
      />
        )} 

 
      </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  viewMargin:{
    margin:5
  },
 card: {
    borderRadius: 12,
    padding: 20,
    marginVertical: 15,
  },
  text: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  subText: {
    color: "white",
    fontSize: 16,
    marginTop:10,
    
  },
  title:{
    color :"green",
    fontSize:18,

  },
   subTitle:{
    color :"green",
    fontSize:14,
    
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
    marginTop:10
  },

  percentText: {
    color: "white",
    fontSize: 12,
  },

  progressBackground: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom:10
  },
  progressFill: {
    height: "100%",
    backgroundColor: "white",
  },
});