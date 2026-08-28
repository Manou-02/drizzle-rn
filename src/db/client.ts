import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import * as schema from "./schema";

// 'enableChangeListener' is required if you want to use live queries
const expoDb = openDatabaseSync("app.db", { enableChangeListener: true });

export const db = drizzle(expoDb, { schema });
