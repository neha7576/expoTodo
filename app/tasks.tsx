import { getTodos } from "@/api/todoApi";
import ScreenLayout from "@/components/ScreenLayout";
import TaskItem from "@/components/TaskItem";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import {  FlatList, StyleSheet } from "react-native";


export default function Tasks(){
  const [todos, setTodos] = useState<any[]>([]);

  const loadTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);


    return(
       
      
         <ScreenLayout title="Task" showBack>
              <Stack.Screen options={{ headerShown: false }} />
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
        </ScreenLayout>
      
    
    )
}

const styles = StyleSheet.create({
   
})