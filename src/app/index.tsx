import NetInfo from "@react-native-community/netinfo";
import { router, useFocusEffect } from "expo-router";
import { useState, useCallback } from "react";
import { AppState, FlatList, Text, View, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { today, sync } from "../store";
import { styles as s, Action } from "../ui";

export default function Home() {
  const [rows, refresh] = useState(today);
  const [online, setOnline] = useState(false);
  const [busy, setBusy] = useState(false);
  const run = useCallback(async (force = false) => {
    refresh(today());
    const net = await NetInfo.fetch();
    const connected = !!net.isConnected && net.isInternetReachable !== false;
    setOnline(connected);
    if (!connected || AppState.currentState !== "active") return;
    setBusy(true);
    try {
      await sync(force);
    } catch {
      Alert.alert("Sync interrupted", "Your saved visits will be retried.");
    } finally {
      refresh(today());
      setBusy(false);
    }
  }, []);
  useFocusEffect(
    useCallback(() => {
      refresh(today());
      const unsubscribe = NetInfo.addEventListener(() => void run());
      const listener = AppState.addEventListener("change", (state) => {
        if (state === "active") void run();
      });
      const timer = setInterval(() => void run(), 5000);
      return () => {
        unsubscribe();
        listener.remove();
        clearInterval(timer);
      };
    }, [run]),
  );
  const count = rows.filter((v) => v.synced).length;
  return (
    <SafeAreaView edges={["bottom"]} style={s.page}>
      <Text style={s.label}>
        {new Date().toLocaleDateString(undefined, {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
      </Text>
      <Text style={s.title}>Today’s visits</Text>
      <View style={s.summary}>
        <Text style={s.white}>
          {rows.length} visits · {count} synced · {rows.length - count} pending
        </Text>
        {online ? (
          <Text
            accessibilityRole="button"
            onPress={() => void run(true)}
            style={s.white}
          >
            {busy && rows.length > count
              ? "Syncing…"
              : "Retry pending visits  ↻"}
          </Text>
        ) : (
          <Text style={s.white}>Offline · Visits stay on this phone</Text>
        )}
      </View>
      <FlatList
        data={rows}
        ListEmptyComponent={
          <Text style={s.label}>No visits yet. Log your first shop below.</Text>
        }
        renderItem={({ item: v }) => (
          <View style={s.card}>
            <Text style={s.shop}>{v.shop}</Text>
            <Text>
              {v.outcome} ·{" "}
              {new Date(v.created).toLocaleTimeString(undefined, {
                hour: "numeric",
                minute: "2-digit",
              })}
            </Text>
            {!!v.note && <Text style={s.label}>{v.note}</Text>}
            <Text
              style={{
                color: v.synced ? "#12674e" : "#965009",
                fontWeight: "600",
              }}
            >
              {v.synced
                ? "✓ Synced"
                : v.attempts
                  ? "Sync failed · Will retry"
                  : "Pending sync"}
            </Text>
          </View>
        )}
      />
      <Action title="+  Log visit" onPress={() => router.push("/log")} />
    </SafeAreaView>
  );
}
