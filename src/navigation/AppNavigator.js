import { createStackNavigator } from '@react-navigation/stack';
import CategoryDetailScreen from '../screens/CategoryDetailScreen';
import DocumentDetailScreen from '../screens/DocumentDetailScreen';
import ReaderScreen from '../screens/ReaderScreen';
import UpgradeScreen from '../screens/UpgradeScreen';
import TabNavigator from './TabNavigator';
const Stack = createStackNavigator();
const AppNavigator = () => {
  return (
     <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="CategoryDetail" component={CategoryDetailScreen} />
      <Stack.Screen name="DocumentDetail" component={DocumentDetailScreen} />
      <Stack.Screen name="Reader" component={ReaderScreen} />
      <Stack.Screen name="Upgrade" component={UpgradeScreen} />
    </Stack.Navigator>
  );
};
export default AppNavigator;