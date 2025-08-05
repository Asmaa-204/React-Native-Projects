import { useState } from "react";
import {
  Button,
  Image,
  Modal,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

const style = StyleSheet.create({
  inputContainer: {
    backgroundColor: "#311b6b",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  image: {
    height: 100,
    width: 100,
  },
  inputField: {
    width: "80%",
    borderColor: "#cccc",
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#ebe1f9",
    paddingVertical: 15,
    paddingHorizontal: 25,
  },
  buttons: {
    width: "80%",
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
});

function TextField({ handleAddGoal, isModalVisible, handleCancel }) {
  const [currentGoal, setCurrentGoal] = useState("");

  function handlePress() {
    if (currentGoal == "") return;
    handleAddGoal(currentGoal);
    setCurrentGoal("");
  }

  return (
    <Modal visible={isModalVisible} animationType="slide">
      <View style={style.inputContainer}>
        <Image style={style.image} source={require("../assets/goal.png")} />
        <TextInput
          style={style.inputField}
          placeholder="Your goal"
          value={currentGoal}
          onChangeText={(e) => setCurrentGoal(e)}
        />
        <View style={style.buttons}>
          <View>
            <Button onPress={handleCancel} title="cancel" color="#f31282" />
          </View>
          <View>
            <Button onPress={handlePress} title="Add goal" color="#5a0acc" />
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default TextField;
