import { SafeAreaView } from "react-native-safe-area-context";
import { View, StyleSheet } from "react-native";
import CustomHeader from "./CustomHeader";

type Props = {
  title: string;
  showBack?: boolean;
  children: React.ReactNode;
};

export default function ScreenLayout({
  title,
  showBack,
  children,
}: Props) {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <CustomHeader title={title} showBack={showBack} />

      <View style={styles.body}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "green",
  },
  body: {
    flex: 1,
    backgroundColor: "white",
    padding: 16,
  },
});