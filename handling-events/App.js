import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as Font from 'expo-font';

export default function App() {
  const [cari, setCari] = useState('');
  const [items, setItems] = useState([]);

  function searchHereHandler(cariItem) {
    setCari(cariItem);
  };

  function addItemHandler() {
    if (cari.trim() !== '') {
      setItems(currentItems => [...currentItems, cari]);
      setCari(''); // ← bersihkan input setelah tambah
    }
  }

  return (
    <View style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        {/* Left Icon */}
        <View style={styles.headerLeft}>
          <Ionicons name="list-outline" size={25} color="black" />
        </View>

        {/* Center Title */}
        <View style={styles.headerCenter}>
          <Text style={styles.textHeader}>Home</Text>
        </View>

        {/* Right Icon */}
        <View style={styles.headerRight}>
          <Ionicons name="ellipsis-vertical" size={25} color="black" />
        </View>
      </View>

      {/* Search Input (below header) */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search Here"
          onChangeText={searchHereHandler}
        />
        <Button title="Add Item" onPress={addItemHandler} />
      </View>

      <View style={{
        borderWidth: 0.5,
        borderColor: '#000',
        marginBottom: 20
      }}>
      </View>

      <View>
        {items.map((goal, index) => (
          <View key={index} style={styles.itemRow}>
            <Text>{goal}</Text>
            <TouchableOpacity>
              <Text style={{ color: 'red' }}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 50, // memberi ruang di bawah status bar
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // otomatis atur jarak antar elemen
    height: 50,
    marginBottom: 8,
  },
  headerLeft: {
    flex: 1,
    alignItems: 'flex-start',
  },
  headerCenter: {
    flex: 2,
    alignItems: 'center',
  },
  headerRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  textHeader: {
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'GolosText-Bold',
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: '#007aff',
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    marginRight: 8,
    fontFamily: 'GolosText-Regular', // ← input juga pakai font ini
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  }
});