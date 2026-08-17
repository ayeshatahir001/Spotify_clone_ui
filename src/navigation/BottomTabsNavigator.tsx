import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/main/HomeScreen';
import SearchTemp from '../screens/main/ SearchTemp';

import PremiumScreen from '../screens/main/PremiumScreen';
import CreateScreen from '../screens/main/CreateScreen';

import { MainTabParamList } from './types';
import LibraryTemp from '../screens/main/ LibraryTemp';



const Tab = createBottomTabNavigator<MainTabParamList>();

export default function BottomTabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Search"
        component={SearchTemp}
      />

      <Tab.Screen
        name="Library"
        component={LibraryTemp}
      />

      <Tab.Screen
        name="Premium"
        component={PremiumScreen}
      />

      <Tab.Screen
        name="Create"
        component={CreateScreen}
      />
    </Tab.Navigator>
  );
}