import React, { useState, useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import your screens (all in root folder)
import Login from './Login';
import Signup from './Signup';
import ForgotPassword from './Forgotpassword';
import Home from './Home';
import JournalsPage from './Journals';
import Tasks from './Tasks';
import SocialConnections from './SocialConnections';
import Notifications from './Notifications';
import Profile from './Profile';

const Stack = createNativeStackNavigator();

export default function App() {
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const navigationRef = useRef(null);

  // Reset navigation when auth state changes
  useEffect(() => {
    if (navigationRef.current) {
      if (userLoggedIn) {
        navigationRef.current.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      } else {
        navigationRef.current.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    }
  }, [userLoggedIn]);

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator 
        screenOptions={{ headerShown: true }}
        initialRouteName="Login"
      >
        {/* Auth screens */}
        <Stack.Screen name="Login" options={{ title: 'Login' }}>
          {(props) => (
            <Login 
              {...props} 
              onLogin={() => setUserLoggedIn(true)} 
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Signup" options={{ title: 'Sign Up' }}>
          {(props) => (
            <Signup 
              {...props} 
              onSignup={() => setUserLoggedIn(true)} 
            />
          )}
        </Stack.Screen>
        <Stack.Screen 
          name="ForgotPassword" 
          component={ForgotPassword}
          options={{ title: 'Forgot Password' }}
        />
        
        {/* Authenticated screens */}
        <Stack.Screen 
          name="Home" 
          options={{ title: 'Home' }}
        >
          {(props) => (
            <Home 
              {...props} 
              onLogout={() => setUserLoggedIn(false)} 
            />
          )}
        </Stack.Screen>
        <Stack.Screen 
          name="Journals" 
          component={JournalsPage}
          options={{ title: 'Journals' }}
        />
        <Stack.Screen 
          name="Tasks" 
          component={Tasks}
          options={{ title: 'Tasks' }}
        />
        <Stack.Screen 
          name="SocialConnections" 
          component={SocialConnections}
          options={{ title: 'Social' }}
        />
        <Stack.Screen 
          name="Notifications" 
          component={Notifications}
          options={{ title: 'Notifications' }}
        />
        <Stack.Screen 
          name="Profile" 
          component={Profile}
          options={{ title: 'Profile' }}
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}