import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { C, shadow } from './src/theme';
import { AppStateProvider } from './src/appState';
import { Splash, Onboarding, SignIn, SignUp, Verification, ResetPassword } from './src/screens/Auth';
import { Home, EventDetails, MapScreen, Search, Events, Filter, Profile, Notifications, SavedEvents } from './src/screens/Main';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TABS = [
  { name: 'Explore', icon: 'compass' },
  { name: 'Events', icon: 'calendar' },
  null, // chỗ cho nút + ở giữa
  { name: 'Map', icon: 'location' },
  { name: 'Profile', icon: 'person' },
];

function TabBar({ state, navigation }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flexDirection: 'row', backgroundColor: '#fff', paddingBottom: insets.bottom + 6, paddingTop: 10, borderTopLeftRadius: 20, borderTopRightRadius: 20, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, elevation: 12 }}>
      {TABS.map((t, i) => {
        if (!t) {
          return (
            <View key="fab" style={{ flex: 1, alignItems: 'center' }}>
              <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('Search')} style={[{ position: 'absolute', top: -34, width: 54, height: 54, borderRadius: 27, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' }, shadow]}>
                <Ionicons name="add" size={28} color="#fff" />
              </TouchableOpacity>
            </View>
          );
        }
        const routeIndex = state.routes.findIndex((r) => r.name === t.name);
        const focused = state.index === routeIndex;
        return (
          <TouchableOpacity key={t.name} style={{ flex: 1, alignItems: 'center' }} onPress={() => navigation.navigate(t.name)}>
            <Ionicons name={t.icon} size={22} color={focused ? C.primary : '#C8CAD8'} />
            <Text style={{ fontSize: 11, marginTop: 3, color: focused ? C.primary : '#C8CAD8' }}>{t.name === 'Profile' ? 'Prfile' : t.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator tabBar={(p) => <TabBar {...p} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Explore">{(p) => <Home {...p} rootNav={p.navigation.getParent()} />}</Tab.Screen>
      <Tab.Screen name="Events">{(p) => <Events {...p} isTab />}</Tab.Screen>
      <Tab.Screen name="Map">{(p) => <MapScreen {...p} rootNav={p.navigation.getParent()} />}</Tab.Screen>
      <Tab.Screen name="Profile">{(p) => <Profile {...p} rootNav={p.navigation.getParent()} />}</Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Splash" component={Splash} />
            <Stack.Screen name="Onboarding" component={Onboarding} />
            <Stack.Screen name="SignIn" component={SignIn} />
            <Stack.Screen name="SignUp" component={SignUp} />
            <Stack.Screen name="Verification" component={Verification} />
            <Stack.Screen name="ResetPassword" component={ResetPassword} />
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="EventDetails" component={EventDetails} />
            <Stack.Screen name="Search" component={Search} />
            <Stack.Screen name="EventsList" component={Events} />
            <Stack.Screen name="Notifications" component={Notifications} />
            <Stack.Screen name="SavedEvents" component={SavedEvents} />
            <Stack.Screen name="Filter" component={Filter} options={{ presentation: 'transparentModal', animation: 'fade' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </AppStateProvider>
  );
}
