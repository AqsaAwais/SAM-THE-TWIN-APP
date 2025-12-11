import React, { useState } from "react";
import { 
  View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ScrollView
} from "react-native";
import { Picker } from "@react-native-picker/picker";

function Signup({ navigation, onSignup }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    interest: "",
    gender: "",
    personality: "",
    education: "",
  });

  const [error, setError] = useState("");

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    // Check if any field is empty
    for (let key in formData) {
      if (!formData[key]) {
        setError("Please fill all the fields!");
        return;
      }
    }

    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setError("");
    alert("Account Created Successfully!");
    onSignup(); // Call the parent function to log in
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topSection}>
        <Image source={require("./assets/logo.jpg")} style={styles.logo} />
        <Text style={styles.appName}>SAM THE TWIN</Text>
        <Text style={styles.motive}>Let's build your personalized space.</Text>
      </View>

      {/* Form Card */}
      <View style={styles.formCard}>
        {error ? <Text style={styles.errorMsg}>{error}</Text> : null}

        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.half]}
            placeholder="First Name"
            value={formData.firstName}
            onChangeText={(val) => handleChange("firstName", val)}
          />
          <TextInput
            style={[styles.input, styles.half]}
            placeholder="Last Name"
            value={formData.lastName}
            onChangeText={(val) => handleChange("lastName", val)}
          />
        </View>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={formData.email}
          onChangeText={(val) => handleChange("email", val)}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={formData.password}
          onChangeText={(val) => handleChange("password", val)}
          secureTextEntry
        />

        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChangeText={(val) => handleChange("confirmPassword", val)}
          secureTextEntry
        />

        {/* Pickers */}
        <Picker
          selectedValue={formData.interest}
          onValueChange={(val) => handleChange("interest", val)}
          style={styles.input}
        >
          <Picker.Item label="Interest" value="" />
          <Picker.Item label="Mental Health" value="Mental Health" />
          <Picker.Item label="Productivity" value="Productivity" />
          <Picker.Item label="Self Improvement" value="Self Improvement" />
        </Picker>

        <Picker
          selectedValue={formData.gender}
          onValueChange={(val) => handleChange("gender", val)}
          style={styles.input}
        >
          <Picker.Item label="Gender" value="" />
          <Picker.Item label="Female" value="Female" />
          <Picker.Item label="Male" value="Male" />
          <Picker.Item label="Other" value="Other" />
        </Picker>

        

        <Picker
          selectedValue={formData.education}
          onValueChange={(val) => handleChange("education", val)}
          style={styles.input}
        >
          <Picker.Item label="Education Level" value="" />
          <Picker.Item label="Matric" value="Matric" />
          <Picker.Item label="Intermediate" value="Intermediate" />
          <Picker.Item label="Bachelor" value="Bachelor" />
          <Picker.Item label="Masters" value="Masters" />
        </Picker>

        <TouchableOpacity style={styles.signupBtn} onPress={handleSubmit}>
          <Text style={styles.signupBtnText}>Create Account</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.loginText}>
        Already have an account?{" "}
        <Text style={styles.loginLink} onPress={() => navigation.navigate("Login")}>
          Login
        </Text>
      </Text>
    </ScrollView>
  );
}

export default Signup;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#FAF7F2",
    alignItems: "center",
    paddingBottom: 30,
  },
  topSection: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 40,
    borderRadius: 20,
    backgroundColor: "#D6A84F",
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: "contain",
    marginBottom: 10,
  },
  logoPlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: "#fff",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  logoText: {
    color: "#D6A84F",
    fontSize: 20,
    fontWeight: "bold",
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  motive: {
    fontSize: 14,
    opacity: 0.9,
    color: "#fff",
    textAlign: "center",
  },
  formCard: {
    width: "100%",
    maxWidth: 600,
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  errorMsg: {
    color: "red",
    fontSize: 13,
    marginBottom: 10,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    flexWrap: "wrap",
  },
  half: {
    flex: 1,
    minWidth: "48%",
  },
  input: {
    width: "100%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    marginTop: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  signupBtn: {
    width: "100%",
    padding: 15,
    marginTop: 18,
    backgroundColor: "#D6A84F",
    borderRadius: 14,
    alignItems: "center",
  },
  signupBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  loginText: {
    marginTop: 20,
    fontSize: 14,
    textAlign: "center",
  },
  loginLink: {
    color: "#C0903E",
    fontWeight: "bold",
  },
});