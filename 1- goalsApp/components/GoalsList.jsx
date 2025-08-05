import { FlatList, StyleSheet, Text, View } from "react-native";
import GoalItem from "./GoalItem";

const style = StyleSheet.create({
  goalsContainer: {
    flex: 6,
    marginTop: 20,
  },
});

function GoalsList({ goals, handleDelete }) {
  return (
    <View style={style.goalsContainer}>
      <View>
        <FlatList
          data={goals}
          renderItem={(itemObj) => (
            <GoalItem handleDelete={handleDelete} item={itemObj.item} />
          )}
          keyExtractor={(itemObj) => itemObj.id}
        />
      </View>
    </View>
  );
}

export default GoalsList;
