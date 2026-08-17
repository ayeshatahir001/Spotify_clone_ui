import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useState } from 'react';

export default function LoginScreen({
  navigation,
}: any) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username && password) {
      navigation.replace('MainTabs');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        MUSIC
      </Text>

      <Text style={styles.title}>
        Welcome Back
      </Text>

      <Text style={styles.subtitle}>
        Log in to continue listening
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#777"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#777"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Pressable
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>
          LOG IN
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  logo: {
    color: '#1ED760',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  title: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#aaa',
    fontSize: 15,
    marginTop: 8,
    marginBottom: 35,
  },

  input: {
    backgroundColor: '#181818',
    borderColor: '#444',
    borderWidth: 1,
    color: '#fff',
    paddingHorizontal: 15,
    height: 52,
    borderRadius: 8,
    marginBottom: 15,
  },

  button: {
    height: 52,
    backgroundColor: '#1ED760',
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#000',
    fontWeight: 'bold',
  },
});