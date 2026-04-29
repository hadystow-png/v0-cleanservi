import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationIndependentTree, NavigationContainer } from '@react-navigation/native';
import { StyleSheet } from 'react-native';
import Colors from '../../constants/Colors';
import HomeScreen from './home';
import BookingScreen from './booking';
import OffersScreen from './offers';
import MessagesScreen from './messages';
import ProfileScreen from './profile';

const Tab = createBottomTabNavigator();

export default function TabsLayout() {
  return (
    <NavigationIndependentTree>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: Colors.primary.green,
            tabBarInactiveTintColor: Colors.text.gray,
            tabBarStyle: styles.tabBar,
            tabBarLabelStyle: styles.tabBarLabel,
          }}
        >
          <Tab.Screen
            name="home"
            component={HomeScreen}
            options={{
              title: 'الرئيسية',
              tabBarLabel: 'الرئيسية',
            }}
          />
          <Tab.Screen
            name="bookings"
            component={BookingScreen}
            options={{
              title: 'حجوزاتي',
              tabBarLabel: 'حجوزاتي',
            }}
          />
          <Tab.Screen
            name="offers"
            component={OffersScreen}
            options={{
              title: 'العروض',
              tabBarLabel: 'العروض',
            }}
          />
          <Tab.Screen
            name="messages"
            component={MessagesScreen}
            options={{
              title: 'الرسائل',
              tabBarLabel: 'الرسائل',
            }}
          />
          <Tab.Screen
            name="profile"
            component={ProfileScreen}
            options={{
              title: 'الملف الشخصي',
              tabBarLabel: 'الملف الشخصي',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </NavigationIndependentTree>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.background.white,
    borderTopColor: Colors.border.light,
    borderTopWidth: 1,
    paddingBottom: 8,
    paddingTop: 8,
    height: 60,
  },
  tabBarLabel: {
    fontSize: 11,
    marginTop: 4,
    fontFamily: 'Cairo',
  },
});
