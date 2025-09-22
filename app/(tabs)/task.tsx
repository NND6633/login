// app/task.tsx
import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  addTask,
  toggleTask,
  removeTask,
  setTasks,
} from "@/store/taskSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { ThemeContext } from "@/contexts/ThemeContext";
import { TaskItem } from "@/contexts/TaskItem";

export default function TaskScreen() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const dispatch = useDispatch();
  const tasks = useSelector((s: RootState) => s.tasks.list);
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const router = useRouter();

  // Load saved tasks at mount
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("@tasks");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) dispatch(setTasks(parsed));
        }
      } catch (e) {
        console.warn(e);
      }
    })();
  }, [dispatch]);

  // Save tasks whenever change
  useEffect(() => {
    AsyncStorage.setItem("@tasks", JSON.stringify(tasks)).catch(() => {});
  }, [tasks]);

  const handleAdd = () => {
    const idTrimmed = id.trim();
    if (!idTrimmed) {
      Alert.alert("Lỗi", "ID là bắt buộc!");
      return;
    }
    dispatch(addTask({ id: idTrimmed, title: title.trim() }));
    setId("");
    setTitle("");
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("@session");
    router.replace("/");
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme === "light" ? "#fff" : "#111" },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.headerText,
            { color: theme === "light" ? "#000" : "#fff" },
          ]}
        >
          Tasks
        </Text>
        <View style={styles.headerButtons}>
          <Button title={`Theme: ${theme}`} onPress={toggleTheme} />
          <Button title="Logout" onPress={handleLogout} />
        </View>
      </View>

      <View style={styles.addRow}>
        <TextInput
          placeholder="Enter ID (required)"
          placeholderTextColor={theme === "light" ? "#888" : "#aaa"}
          value={id}
          onChangeText={setId}
          style={[
            styles.input,
            {
              backgroundColor: theme === "light" ? "#f6f6f6" : "#222",
              color: theme === "light" ? "#000" : "#fff",
            },
          ]}
        />
        <TextInput
          placeholder="Enter Title (optional)"
          placeholderTextColor={theme === "light" ? "#888" : "#aaa"}
          value={title}
          onChangeText={setTitle}
          style={[
            styles.input,
            {
              backgroundColor: theme === "light" ? "#f6f6f6" : "#222",
              color: theme === "light" ? "#000" : "#fff",
            },
          ]}
        />
        <Button title="Add" onPress={handleAdd} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            item={item}
            onToggle={() => dispatch(toggleTask(item.id))}
            onRemove={() =>
              Alert.alert("Xác nhận", "Xóa task này?", [
                { text: "Hủy", style: "cancel" },
                {
                  text: "Xóa",
                  style: "destructive",
                  onPress: () => dispatch(removeTask(item.id)),
                },
              ])
            }
          />
        )}
        ListEmptyComponent={
          <Text
            style={{
              textAlign: "center",
              marginTop: 20,
              color: theme === "light" ? "#444" : "#ccc",
            }}
          >
            No tasks yet
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, paddingHorizontal: 12 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  headerText: { fontSize: 22, fontWeight: "700" },
  headerButtons: { flexDirection: "row", gap: 8 },
  addRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
    flexWrap: "wrap",
  },
  input: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    marginRight: 8,
  },
});
