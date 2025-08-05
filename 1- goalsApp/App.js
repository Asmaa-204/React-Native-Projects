import { useState } from "react";
import { Button, StyleSheet, View } from "react-native";
import TextField from "./components/TextField";
import GoalsList from "./components/GoalsList";
import { StatusBar } from "expo-status-bar";

const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
});

function App() {
  const [goals, setGoals] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);

  function handleDelete(id) {
    setGoals((prev) => {
      return prev.filter((goal) => goal.id != id);
    });
  }

  function handleAddGoal(currentGoal) {
    setIsModalVisible(false);
    setGoals((prevGoals) => [
      ...prevGoals,
      { text: currentGoal, id: new Date().toISOString() },
    ]);
  }

  return (
    <>
      <StatusBar style='inverted' />
      <View style={style.container}>
        <TextField
          isModalVisible={isModalVisible}
          handleAddGoal={handleAddGoal}
          handleCancel={() => setIsModalVisible((prev) => !prev)}
        />
        <Button
          title="Add goal"
          onPress={() => setIsModalVisible((prev) => !prev)}
        />
        <GoalsList goals={goals} handleDelete={handleDelete} />
      </View>
    </>
  );
}

export default App;
