import { Tabs } from "expo-router";
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#3873F3',
        tabBarInactiveTintColor: '#9CA3AF',
        
        tabBarStyle: {
          height: 75 + insets.bottom,
        
          backgroundColor: '#FFFFFF',
          elevation: 0, // Remove a sombra no Android
          borderTopWidth: 1,
        },

        tabBarItemStyle: {
          marginTop: 10,
          alignItems: 'center',
        },

        tabBarLabelStyle: {
          fontSize: 14,
          paddingBottom: 5, 
        },

        tabBarIconStyle: {
          paddingTop: 5,
        }
      }}
      
    >

      <Tabs.Screen
        name="home"
        options={{
          tabBarLabel: 'Info',
          tabBarIcon: ({ color }) => (
            <Entypo name="home" size={36} color={color} style={{ width: 36, height: 36 }} />
          ),
        }}
      />
      <Tabs.Screen
        name="lessons"
        options={{
          tabBarLabel: 'Audios',
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="clipboard-list" size={32} color={color} style={{ width: 24, height: 36 }} />
          ),
        }}
      />
    </Tabs>
  );
}