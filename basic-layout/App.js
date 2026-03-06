import { StyleSheet, View, Text } from 'react-native';

const App = () => {
  return (
    <View style={styles.area}>
      <View style={styles.kotakPertama}>One</View>
      <View style={styles.kotakKedua}>Two</View>
      <View style={styles.kotakKetiga}>Three</View>
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    flexDirection: 'row',
    backgroundColor: 'black',
  },
  kotakPertama: {
    backgroundColor: 'blue', width: 100, height: 100,
  },
  kotakKedua: {
    backgroundColor: 'yellow', width: 100, height: 100,
  },
  kotakKetiga: {
    backgroundColor: 'green', width: 100, height: 100,
  },
})

export default App;
