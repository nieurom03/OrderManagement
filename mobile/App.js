import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import { StatusBar } from 'expo-status-bar';
import store from './src/redux/store';
import AppNavigator from './src/navigation/AppNavigator';
import { loadToken } from './src/redux/slices/authSlice';

export default function App() {
  useEffect(() => {
    // Load saved token on app start
    store.dispatch(loadToken());
  }, []);

  return (
    <Provider store={store}>
      <NavigationContainer>
        <StatusBar style="auto" />
        <AppNavigator />
      </NavigationContainer>
    </Provider>
  );
}

