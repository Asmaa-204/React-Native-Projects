import { Pressable, StyleSheet, Text, View } from "react-native";

const style = StyleSheet.create({
  goalItem: {
    backgroundColor: "#b262eb",
    marginBottom: 10,
    borderRadius: 5,
  },
  goalText: {
    color: "white",
    padding: 10,
  },
});

function GoalItem({ item, handleDelete }) {
  return (
    <Pressable
      onPress={() => {
        handleDelete(item.id);
      }}
      android_ripple={{ color: "#555555" }}
      style={style.goalItem}
    >
      <Text style={style.goalText}>{item.text}</Text>
    </Pressable>
  );
}

export default GoalItem;
