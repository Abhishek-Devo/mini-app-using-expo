import React, { useState } from "react";
import {
    Button,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

const Settings = () => {
  const [userName, setUserName] = useState("");
  const [randomRepoName, setRandomRepoName] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const fetchRepo = () => {
    fetch(`https://api.github.com/users/${userName}/repos`)
      .then((response) => response.json())
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) {
          console.warn("No repos found");
          return;
        }
        const random = data[Math.floor(Math.random() * data.length)];
        setRandomRepoName(random.name);
        setModalVisible(true);
      })
      .catch((error) => console.error(error));
  };

  return (
    <View style={styles.container}>
      <Text>settings</Text>
      <TextInput
        style={styles.input}
        placeholder="enter your name"
        value={userName}
        onChangeText={setUserName}
      />

      <Button title="fetch repos" onPress={fetchRepo} />

      {/* Modal lives in the render tree, not inside onPress */}
      <Modal transparent animationType="fade" visible={modalVisible}>
        <View style={styles.overlay}>
          <View style={styles.box}>
            <Text style={styles.title}>Repo Found! 🎉</Text>
            <Text style={styles.message}>{randomRepoName}</Text>
            <Pressable
              style={[styles.button, styles.buttonNormal]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.buttonText}>OK</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed ? styles.buttonPressed : styles.buttonNormal,
        ]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.text}>Modern Btn</Text>
      </Pressable>

      <Text style={styles.repoName}>Random Repo: {randomRepoName}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    width: "80%",
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "yellow",
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 4,
    elevation: 3,
  },
  buttonNormal: {
    backgroundColor: "blue",
  },
  buttonPressed: {
    backgroundColor: "lightblue",
  },
  text: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  repoName: {
    fontSize: 20,
    color: "black",
    marginTop: 10,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    backgroundColor: "#1e1e2e",
    borderRadius: 16,
    padding: 24,
    width: "80%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#cdd6f4",
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    color: "#a6adc8",
    marginBottom: 20,
    textAlign: "center",
  },
  buttonText: {
    color: "#1e1e2e",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default Settings;
