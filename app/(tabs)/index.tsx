import React, { useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { AuthProvider, AuthContext } from "../../context/AuthContext";

import SignInScreen from "../../screens/SignInScreen";
import ExplorerScreen from "../../screens/ExplorerScreen";
import AccountScreen from "../../screens/AccountScreen";

const Tab = createBottomTabNavigator();

function MainApp() {

  const { userToken } = useContext(AuthContext);

  if (userToken == null) {
    return <SignInScreen />;
  }

  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Explorer"
        component={ExplorerScreen}
      />

      <Tab.Screen
        name="Account"
        component={AccountScreen}
      />
    </Tab.Navigator>
  );
}

export default function Index() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}