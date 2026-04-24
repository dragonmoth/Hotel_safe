import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { HotelConnectScreen } from './src/screens/HotelConnect'
import { RegistrationScreen } from './src/screens/Registration'
import { HomeDashboardScreen } from './src/screens/HomeDashboard'
import { EmergencyActiveScreen } from './src/screens/EmergencyActive'
import { FamilyLocationScreen } from './src/screens/FamilyLocation'
import { SOSConfirmationScreen } from './src/screens/SOSConfirmation'
import { MyProfileScreen } from './src/screens/MyProfile'
import { StaffLoginScreen } from './src/screens/StaffLogin'
import { StaffDashboardScreen } from './src/screens/StaffDashboard'
import { CommanderDashboardScreen } from './src/screens/CommanderDashboard'

const Stack = createStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="HotelConnect" component={HotelConnectScreen} />
        <Stack.Screen name="Registration" component={RegistrationScreen} />
        <Stack.Screen name="Home" component={HomeDashboardScreen} />
        <Stack.Screen name="EmergencyActive" component={EmergencyActiveScreen} />
        <Stack.Screen name="FamilyLocation" component={FamilyLocationScreen} />
        <Stack.Screen name="SOSConfirmation" component={SOSConfirmationScreen} />
        <Stack.Screen name="MyProfile" component={MyProfileScreen} />
        <Stack.Screen name="StaffLogin" component={StaffLoginScreen} />
        <Stack.Screen name="StaffDashboard" component={StaffDashboardScreen} />
        <Stack.Screen name="CommanderDashboard" component={CommanderDashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}