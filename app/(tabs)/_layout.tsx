import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';
export default function() {
  return (
    // You can color the whole tab bar from here
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#ffd33d',
        headerStyle: {
          backgroundColor: '#25292e',
        },
        headerShadowVisible: false,
        headerTintColor: '#fff',
        tabBarStyle: {
          backgroundColor: '#25292e',
        },
      }}
    >
      {/* You can color the individual icons like this */}
      <Tabs.Screen name="index" options={{
        title: 'Home',
        tabBarIcon: ({ color, focused }) => (<Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />)
      }} />
      <Tabs.Screen name="about" options={{
        title: 'About',
        tabBarIcon: ({ color, focused }) => (<Ionicons name={focused ? 'information-circle' : 'information-circle-outline'} color={color} size={24} />)
      }} />
    </Tabs>
  );
}

