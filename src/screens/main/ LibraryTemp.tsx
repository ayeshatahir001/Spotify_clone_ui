import {
  StyleSheet,
  Text,
  View,
} from 'react-native';



export default function LibraryTemp() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Your Library
      </Text>

      <Text style={styles.text}>
        Playlists will come from API here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },

  text: {
    color: '#aaa',
    marginTop: 10,
  },
});