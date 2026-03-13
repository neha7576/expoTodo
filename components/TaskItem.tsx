import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  title: string;
  subtitle?: string;
  onPress?: () => void;
};

export default function TaskItem({ title, subtitle, onPress }: Props) {

  const initials = title.substring(0, 2).toUpperCase();

  return (
    <Pressable style={[styles.card, styles.row]} onPress={onPress}>
      
   
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{initials}</Text>
      </View>

     
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

   
      <Ionicons name="chevron-forward" size={22} color="#999" />

    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginVertical: 6,
    elevation: 5,
    
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  badge: {
    width: 45,
    height: 45,
    borderRadius: 12,        
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  textContainer: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    fontWeight: "bold",
    fontSize: 15,
  },

  subtitle: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
});