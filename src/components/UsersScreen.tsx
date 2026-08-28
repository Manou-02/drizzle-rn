import { desc } from "drizzle-orm";
import { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { db } from "../db/client";
import { users } from "../db/schema";

export default function UsersScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [userList, setUserList] = useState<Array<typeof users.$inferSelect>>(
    [],
  );

  // 1. READ DATA (Standard Method via useEffect)
  const fetchUsers = async () => {
    try {
      const result = await db.select().from(users).orderBy(desc(users.id));
      setUserList(result);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. INSERT DATA
  const handleAddUser = async () => {
    if (!name || !email) return;

    try {
      await db.insert(users).values({ name, email });

      // Clear inputs and refresh list
      setName("");
      setEmail("");
      fetchUsers();
    } catch (error) {
      console.error("Failed to insert user:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add New User</Text>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />
      <Button title="Insert User" onPress={handleAddUser} />

      <Text style={styles.title}>User List</Text>
      <FlatList
        data={userList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text style={styles.userName}>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 20, fontWeight: "bold", marginVertical: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  userCard: { padding: 15, borderBottomWidth: 1, borderBottomColor: "#eee" },
  userName: { fontWeight: "bold" },
});
