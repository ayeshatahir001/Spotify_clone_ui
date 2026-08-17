import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from'../screens/auth/LoginScreen';
import BottomTabsNavigator from './BottomTabsNavigator';
import { RootStackParamList } from './types';

const Stack= createNativeStackNavigator<RootStackParamList>();



export default function RootNavigator(){
return(
<Stack.Navigator 
   initialRouteName="Login"
   screenOptions={{
    headerShown:false,
   }}
>
   <Stack.Screen
      name="Login"
      component={LoginScreen}
    />

    <Stack.Screen
      name="MainTabs"
      component={BottomTabsNavigator}
    />


</Stack.Navigator>
);
}