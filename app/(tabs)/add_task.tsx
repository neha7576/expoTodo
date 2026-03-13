import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { router, useRouter } from "expo-router";
import ScreenLayout from "@/components/ScreenLayout";
import { addTodo } from "@/api/todoApi";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const createTodo = async (title:string,description:string) => {
    await addTodo(title,description);
  };
  const handleSave = () => {
    if (!title.trim()) {
      alert("Title is required");
      return;
    }
      if (!description.trim()) {
      alert("Description is required");
      return;
    }
createTodo(title,description);
    console.log("Task Saved:", { title, description });
    setTitle("");
    setDescription("");
    router.back();
  };

  return (
    <ScreenLayout title="Add Task" showBack>

  
    <View style={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput
        placeholder="Enter task title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
        style={[styles.input, styles.textArea]}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Task</Text>
      </TouchableOpacity>
    </View>
      </ScreenLayout>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F9FAFB",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    marginTop: 30,
    backgroundColor: "green",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});