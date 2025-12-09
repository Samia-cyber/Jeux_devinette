import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';

export default function GameScreen({ secretNumber, onResetGame }) {
  const [currentGuess, setCurrentGuess] = useState('');
  const [attempts, setAttempts] = useState([]);
  const [gameWon, setGameWon] = useState(false);

  const checkGuess = () => {
    if (currentGuess.length !== 4 || !/^\d{4}$/.test(currentGuess)) {
      Alert.alert('Erreur', 'Veuillez saisir exactement 4 chiffres');
      return;
    }

    let result = '';
    for (let i = 0; i < 4; i++) {
      if (currentGuess[i] === secretNumber[i]) {
        result += '+';
      } else {
        result += '-';
      }
    }

    const newAttempt = {
      guess: currentGuess,
      result: result,
      id: Date.now().toString()
    };

    setAttempts([newAttempt, ...attempts]);

    if (result === '++++') {
      setGameWon(true);
    }

    setCurrentGuess('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Devinez le nombre !</Text>
      
      {gameWon && (
        <View style={styles.winContainer}>
          <Text style={styles.winText}>🎉 Félicitations ! 🎉</Text>
          <Text style={styles.winSubtext}>Vous l'avez deviné !</Text>
          <Text style={styles.resultLarge}>++++</Text>
        </View>
      )}

      {!gameWon && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={currentGuess}
            onChangeText={setCurrentGuess}
            keyboardType="numeric"
            maxLength={4}
            placeholder="Votre devinette"
            placeholderTextColor="#95a5a6"
          />
          
          <TouchableOpacity style={styles.button} onPress={checkGuess}>
            <Text style={styles.buttonText}>Deviner</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.attemptsTitle}>
        Tentatives ({attempts.length})
      </Text>

      <FlatList
        data={attempts}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.attemptItem}>
            <Text style={styles.attemptGuess}>{item.guess}</Text>
            <Text style={[
              styles.attemptResult,
              item.result === '++++' && styles.attemptWin
            ]}>
              {item.result}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucune tentative pour le moment</Text>
        }
      />

      <TouchableOpacity style={styles.resetButton} onPress={onResetGame}>
        <Text style={styles.buttonText}>Nouveau Jeu</Text>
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
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#3498db',
    borderRadius: 10,
    padding: 15,
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: 'bold',
    letterSpacing: 8,
  },
  button: {
    backgroundColor: '#3498db',
    padding: 15,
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
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 20,
  },
  winContainer: {
    backgroundColor: '#2ecc71',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  winText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  winSubtext: {
    fontSize: 18,
    color: 'white',
    marginBottom: 10,
  },
  resultLarge: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 5,
  },
  attemptsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  list: {
    flex: 1,
    marginBottom: 10,
  },
  attemptItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  attemptGuess: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#34495e',
    letterSpacing: 5,
  },
  attemptResult: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e74c3c',
    letterSpacing: 3,
  },
  attemptWin: {
    color: '#2ecc71',
  },
  emptyText: {
    textAlign: 'center',
    color: '#95a5a6',
    fontSize: 16,
    marginTop: 20,
  },
  resetButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});
