import { router } from "expo-router";
import { useRef, useState } from "react";
import { Alert, ScrollView, Text, TextInput, View } from "react-native";
import { save } from "../store";
import { Action, styles as s } from "../ui";

const choices = [
  "Order placed",
  "No order",
  "Follow-up required",
  "Shop closed",
  "Owner unavailable",
];

export default function Log() {
  const [shop, setShop] = useState("");
  const [outcome, setOutcome] = useState("");
  const [note, setNote] = useState("");
  const saved = useRef(false);
  function submit() {
    if (saved.current) return;
    if (!shop.trim() || !outcome)
      return Alert.alert("Enter a shop name and choose an outcome.");
    try {
      save(shop.trim(), outcome, note.trim());
    } catch {
      return Alert.alert(
        "Could not save visit",
        "Check available storage and try again.",
      );
    }
    saved.current = true;
    router.back();
  }
  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 60 }}
    >
      <Text style={s.shop}>Shop name</Text>
      <TextInput
        accessibilityLabel="Shop name"
        style={s.input}
        value={shop}
        onChangeText={setShop}
        placeholder="Enter shop name"
      />
      <Text style={s.shop}>Outcome</Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {choices.map((c) => (
          <Text
            key={c}
            accessibilityRole="radio"
            accessibilityState={{ checked: c === outcome }}
            style={[s.input, c === outcome && s.selected]}
            onPress={() => setOutcome(c)}
          >
            {c}
          </Text>
        ))}
      </View>
      <Text style={s.shop}>Note (optional)</Text>
      <TextInput
        accessibilityLabel="Note"
        multiline
        style={[s.input, { minHeight: 116, textAlignVertical: "top" }]}
        value={note}
        onChangeText={setNote}
      />
      <Action title="Save visit" onPress={submit} />
      <Text style={s.label}>Saved on this phone, even when offline.</Text>
    </ScrollView>
  );
}
