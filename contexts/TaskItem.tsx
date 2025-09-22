import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Task } from "@/store/taskSlice";
import { ThemeContext } from "@/contexts/ThemeContext";

export const TaskItem: React.FC<{
  item: Task;
  onToggle: () => void;
  onRemove: () => void;
}> = ({ item, onToggle, onRemove }) => {
  const { theme } = useContext(ThemeContext);
  const s = styles(theme);

  return (
    <View style={s.row}>
      <View style={{ flex: 1 }}>        
        <Text style={s.idText}>{item.id}</Text>
        
        <Text style={s.descText}>{item.title || "(No description)"}</Text>
        
        <Text style={{ color: item.completed ? "green" : "red", marginTop: 4 }}>
          {item.completed ? "Completed" : "Not completed"}
        </Text>
      </View>

      <View style={s.actions}>
        <TouchableOpacity onPress={onToggle} style={s.doneBtn}>
          <Text style={{ color: "#fff" }}>{item.completed ? "Undo" : "Done"}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onRemove} style={s.delBtn}>
          <Text style={{ color: "#fff" }}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = (theme: "light" | "dark") =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderBottomWidth: 1,
      borderColor: theme === "light" ? "#eee" : "#333",
    },
    idText: {
      fontSize: 18,
      fontWeight: "700",
      color: theme === "light" ? "#000" : "#fff", 
    },
    descText: {
      fontSize: 14,
      color: theme === "light" ? "#555" : "#aaa", 
      marginTop: 2,
    },
    actions: {
      flexDirection: "row",
      gap: 10,
    },
    doneBtn: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 6,
      backgroundColor: "#4CAF50", 
    },
    delBtn: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 6,
      backgroundColor: "#E53935", 
    },
  });
