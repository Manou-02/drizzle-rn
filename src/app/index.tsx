import UsersScreen from "@/components/UsersScreen";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { ActivityIndicator, Text, View } from "react-native";
import { db } from "../db/client";
import migrations from "../drizzle/migrations";

export default function Index() {
  const { success, error } = useMigrations(db, migrations);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Migration error: {error.message}</Text>
      </View>
    );
  }

  if (!success) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Loading database...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <UsersScreen />
    </View>
  );
}
