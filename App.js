import React, { useState } from 'react';
import InputScreen from './screens/InputScreen';
import GameScreen from './screens/GameScreen';

export default function App() {
  const [screen, setScreen] = useState('input');
  const [secretNumber, setSecretNumber] = useState('');

  const handleStartGame = (number) => {
    setSecretNumber(number);
    setScreen('game');
  };

  const handleResetGame = () => {
    setScreen('input');
    setSecretNumber('');
  };

  if (screen === 'input') {
    return <InputScreen onStartGame={handleStartGame} />;
  }

  return (
    <GameScreen 
      secretNumber={secretNumber} 
      onResetGame={handleResetGame} 
    />
  );
}