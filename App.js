import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './Screens/HomeScreen';
import DetailsScreen from './Screens/Details';
import Login from './Screens/Login';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Produtos from './Screens/Produto';
import ExemploPermission from './Screens/exemploPermission';

export default function App() {

  const Stack = createNativeStackNavigator()
  // const Tab = createBottomTabNavigator()

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name='Produtos' component={Produtos}/>
        <Stack.Screen name='Login' component={Login}/>
        <Stack.Screen name='Detalhes' component={DetailsScreen}/>
        <Stack.Screen name='Home' component={HomeScreen}/>
        <Stack.Screen name='ExemploPermission' component={ExemploPermission}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}