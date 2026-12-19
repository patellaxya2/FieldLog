import { Pressable, Text, StyleSheet } from "react-native";

export function Action({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.action}
    >
      <Text style={styles.white}>{title}</Text>
    </Pressable>
  );
}

export const styles = StyleSheet.create({
  page: { flex: 1, padding: 20, gap: 14 },
  title: {
    fontWeight: "700",
    fontSize: 32,
    letterSpacing: -1,
    color: "#173932",
  },
  summary: {
    backgroundColor: "#13483e",
    borderRadius: 18,
    padding: 20,
    gap: 16,
  },
  white: { fontSize: 16, fontWeight: "600", color: "white" },
  shop: { fontWeight: "700", fontSize: 19, color: "#173932" },
  label: { fontSize: 16, color: "#52665e" },
  card: {
    padding: 18,
    gap: 9,
    borderRadius: 16,
    backgroundColor: "white",
    marginBottom: 12,
  },
  action: {
    padding: 17,
    alignItems: "center",
    borderRadius: 14,
    backgroundColor: "#087456",
  },
  input: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    borderColor: "#cedbd5",
    borderWidth: 1,
    color: "#173932",
  },
  selected: { backgroundColor: "#d5f5e7", borderColor: "#087456" },
});
