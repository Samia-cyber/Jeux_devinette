import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function InputScreen({ onStartGame }) {
  const [secretNumber, setSecretNumber] = useState('');

  const handleStartGame = () => {
    if (secretNumber.length !== 4 || !/^\d{4}$/.test(secretNumber)) {
      Alert.alert('Erreur', 'Veuillez saisir exactement 4 chiffres');
      return;
    }
    onStartGame(secretNumber);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jeu de Devinette</Text>
      <Text style={styles.subtitle}>Entrez un nombre à 4 chiffres</Text>
      
      <TextInput
        style={styles.input}
        value={secretNumber}
        onChangeText={setSecretNumber}
        keyboardType="numeric"
        maxLength={4}
        placeholder="Exemple: 1234"
        placeholderTextColor="#95a5a6"
      />
      
      <TouchableOpacity style={styles.button} onPress={handleStartGame}>
        <Text style={styles.buttonText}>Deviner</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 60,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#7f8c8d',
    marginBottom: 40,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#3498db',
    borderRadius: 10,
    padding: 15,
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    letterSpacing: 10,
  },
  button: {
    backgroundColor: '#3498db',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

