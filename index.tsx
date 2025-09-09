import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button, Alert, TouchableOpacity } from 'react-native';

const SERVER_URL = "https://sinag-class-management-server.vercel.app/"


export default function HomeScreen() {
  const [firstName, setFirstName] = useState(``);
  const [lastName, setLastName] = useState(``);
  const [section, setSection] = useState(``);
  const [status, setStatus] = useState(``);
  const [message, setMessage] = useState(``);

  const handlePresent = async()=> {
    setMessage("Present")
    try {
      const response = await fetch (SERVER_URL,{
        method : "POST",
        headers : {
          "Content-Type" : "application/json",
        },
        body : JSON.stringify({
          lastName : lastName,
          firstName : firstName,
          section : section,
          status : "Present",
        }), 
      });

      if (!response.ok) {
        throw new Error ("Server not responding");  
      }

      const result = await response.json();
      setMessage("Attendance is submitted");
      setFirstName("");
      setLastName("");
      setSection("");



    }
    catch (error){
      console.error(error);
      setMessage('Server Error or Connection Failed.');

    }

  };
  const handleAbsent = async()=> {
    setMessage("Absent")
    try {
      const response = await fetch (SERVER_URL,{
        method : "POST",
        headers : {
          "Content-Type" : "application/json",
        },
        body : JSON.stringify({
          lastName : lastName,
          firstName : firstName,
          section : section,
          status : "Absent",
        }), 
      });

      if (!response.ok) {
        throw new Error ("Server not responding");  
      }

      const result = await response.json();
      setMessage("Attendance is submitted");
      setFirstName("");
      setLastName("");
      setSection("");



    }
    catch (error){
      console.error(error);
      setMessage('Server Error or Connection Failed.');

    }

  };


  const handleSubmit = () => {
    if (!firstName || !lastName || !section) {
      Alert.alert('Error', 'Please fill out all fields.');
      return;
    }
    setFirstName('');
    setLastName('');
    setSection('');
    Alert.alert('Success', 'Form submitted successfully!');
  };

  const handleClear = () => {
    setFirstName('');
    setLastName('');
    setSection('');
    Alert.alert('Info', 'All fields cleared!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>HANDSON1</Text>
      
      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>First Name:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter first name"
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Last Name:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter last name"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Section:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Section"
            autoCapitalize="none"
            value={section}
            onChangeText={setSection}
          />
        </View>

        <Text>{message}</Text>

        <View style={styles.buttonContainer}>
          <View>
            <TouchableOpacity onPress={handlePresent}>
                <Text style={{backgroundColor:'skyblue', padding: 20, borderRadius: 25, fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',}}>Present</Text>
            </TouchableOpacity>
          </View>
          <View>
            <TouchableOpacity onPress={handleAbsent}>
                <Text style={{backgroundColor:'red', padding: 20, borderRadius: 25, fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',}}>Absent</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  buttonContainer: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    color: 'blue',
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
});