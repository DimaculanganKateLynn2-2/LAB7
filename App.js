
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
  StatusBar
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';

const foods = [
  { id: '1', name: 'Chicken Adobo' },
  { id: '2', name: 'Sinigang' },
  { id: '3', name: 'Carbonara' },
  { id: '4', name: 'Ice Cream' },
  { id: '5', name: 'Mango Graham' }
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const background = darkMode ? '#19151F' : '#F7F2F8';
  const textColor = darkMode ? '#FFFFFF' : '#413547';
  const cardColor = darkMode ? '#302638' : '#FFFFFF';
  const accent = darkMode ? '#A981BD' : '#825B93';

  const header = (
    <View>
      <Text style={[styles.title, { color: textColor }]}>
        Interactive Input Lab
      </Text>

      <Text style={[styles.subtitle, { color: textColor }]}>
        Kate Lynn Dimaculangan
      </Text>

      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Personal Information
        </Text>

        <Text style={[styles.label, { color: textColor }]}>
          Your Name
        </Text>

        <TextInput
          style={[styles.input, { color: textColor }]}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor="#999999"
        />

        <Text style={[styles.greeting, { color: accent }]}>
          Hello, {name || 'Guest'}!
        </Text>

        <Text style={[styles.label, { color: textColor }]}>
          Your Age
        </Text>

        <TextInput
          style={[styles.input, { color: textColor }]}
          value={age}
          onChangeText={value =>
            setAge(value.replace(/[^0-9]/g, ''))
          }
          placeholder="Enter your age"
          placeholderTextColor="#999999"
          keyboardType="numeric"
          maxLength={3}
        />
      </View>

      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Counter
        </Text>

        <View style={styles.counterRow}>
          <Button
            title="-"
            color={accent}
            onPress={() => setCount(c => c - 1)}
          />

          <Text style={[styles.count, { color: textColor }]}>
            {count}
          </Text>

          <Button
            title="+"
            color={accent}
            onPress={() => setCount(c => c + 1)}
          />
        </View>

        <Pressable
          onPress={() => setCount(0)}
          style={({ pressed }) => [
            styles.resetButton,
            {
              backgroundColor: pressed
                ? '#4C3257'
                : '#825B93'
            }
          ]}
        >
          <Text style={styles.buttonText}>
            Reset Counter
          </Text>
        </Pressable>
      </View>

      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <View style={styles.switchRow}>
          <Text style={[styles.sectionTitle, { color: textColor }]}>
            Dark Mode
          </Text>

          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{
              false: '#CCCCCC',
              true: '#A981BD'
            }}
            thumbColor={darkMode ? '#FFFFFF' : '#EEEEEE'}
          />
        </View>

        <Button
          title="SHOW ALERT"
          color={accent}
          onPress={() =>
            Alert.alert(
              'Hello!',
              `Welcome, ${name || 'Guest'}! You pressed the alert button.`,
              [{ text: 'OK' }]
            )
          }
        />
      </View>

      <Text style={[styles.sectionTitle, { color: textColor }]}>
        My Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: background }
        ]}
      >
        <StatusBar
          barStyle={
            darkMode ? 'light-content' : 'dark-content'
          }
        />

        <FlatList
          data={foods}
          keyExtractor={item => item.id}
          ListHeaderComponent={header}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
          renderItem={({ item }) => (
            <View
              style={[
                styles.foodRow,
                { backgroundColor: cardColor }
              ]}
            >
              <Text style={[styles.foodText, { color: textColor }]}>
                {item.id}. {item.name}
              </Text>
            </View>
          )}
          ListFooterComponent={
            <Text style={[styles.footer, { color: textColor }]}>
              © 2026 Kate Lynn Dimaculangan
            </Text>
          }
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  content: {
    padding: 20,
    paddingBottom: 30
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 5
  },

  subtitle: {
    fontSize: 14,
    marginBottom: 20
  },

  card: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 16
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 12
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8
  },

  input: {
    borderWidth: 1,
    borderColor: '#B9A9C0',
    borderRadius: 9,
    padding: 12,
    fontSize: 16,
    marginBottom: 12
  },

  greeting: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 16
  },

  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16
  },

  count: {
    fontSize: 30,
    fontWeight: 'bold'
  },

  resetButton: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center'
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },

  foodRow: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 8
  },

  foodText: {
    fontSize: 15
  },

  footer: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 20
  }
});
