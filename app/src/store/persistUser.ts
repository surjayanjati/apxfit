import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Store } from "@reduxjs/toolkit";
import type { User } from "../Interface/userInterface";

const STORAGE_KEY = "user";

function toStorage(user: User | null): Record<string, unknown> {
  if (!user) return {};
  const copy = { ...user } as Record<string, unknown>;
  if (copy.dateOfBirth instanceof Date) {
    copy.dateOfBirth = (copy.dateOfBirth as Date).toISOString();
  }
  if (copy.targetDate instanceof Date) {
    copy.targetDate = (copy.targetDate as Date).toISOString();
  }
  return copy;
}

function fromStorage(json: string | null): User | null {
  if (!json) return null;
  try {
    const obj = JSON.parse(json) as Record<string, unknown>;
    if (obj.dateOfBirth && typeof obj.dateOfBirth === "string") {
      obj.dateOfBirth = new Date(obj.dateOfBirth);
    }
    if (obj.targetDate && typeof obj.targetDate === "string") {
      obj.targetDate = new Date(obj.targetDate);
    }
    return obj as User;
  } catch {
    return null;
  }
}

export async function loadUserFromStorage(): Promise<User | null> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return fromStorage(json);
}

export function setupUserPersist(store: Store): () => void {
  return store.subscribe(() => {
    const state = store.getState();
    const user = (state as { user?: { user: User | null } }).user?.user ?? null;
    const toSave = toStorage(user);
    if (Object.keys(toSave).length > 0) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } else {
      AsyncStorage.removeItem(STORAGE_KEY);
    }
  });
}
