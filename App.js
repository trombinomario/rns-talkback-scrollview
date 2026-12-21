import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

const Stack = createNativeStackNavigator();

function BookScreen() {
  return (
    // `role` makes the view important for accessibility, `overflow: 'hidden'` prevents its flattening:
    // it becomes the direct child of the "ScrollView" and the parent of the texts.
    <View role="main" style={styles.screen}>
      <Text style={styles.title} accessibilityRole="header">
        BOOK
      </Text>
      <Text style={styles.text}>Pick a day to see the available times.</Text>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.root}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Book" component={BookScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      {/* Makes the screen smaller than the window, as a tab bar does: TalkBack skips window-sized containers. */}
      <View style={styles.bar} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  bar: { height: 80, backgroundColor: '#123' },
  screen: { flex: 1, overflow: 'hidden', backgroundColor: 'white', paddingTop: 80, padding: 24 },
  title: { fontSize: 32, fontWeight: 'bold' },
  text: { fontSize: 16, marginTop: 12 },
});
