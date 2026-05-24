import { Link, Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';

// import { Container } from './styles';

export default function() {
  return (
    <>
      <Stack.Screen options={{ title: "Bro! Not found" }} />
      <View style={styles.container}>
        <Link style={styles.button} href={"/"}>Go back to homescreen</Link>
      </View>
    </>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#fff',
  },
});
