import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeStackScreen from './HomeNavigator';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const BottomTab = ({ state, navigation }: BottomTabBarProps) => {
    const getActiveRouteName = (state: any): string => {
      const route = state.routes[state.index];
      if (route.state) {
        return getActiveRouteName(route.state);
      }
      return route.name;
    };

    const activeRouteName = getActiveRouteName(state);

    const icons = {
      Koti: 'home-outline',
      Harjoitus: 'barbell-outline',
      Kysely: 'clipboard-outline',
      Kehitys: 'trending-up-outline',
      Kalenteri: 'calendar-outline',
      Profiili: 'person-outline',
    } as const;

    return (
      <View style={styles.tabContainer}>
        {state.routes.map((route, index) => {
          const isActive =
            (route.name === 'Koti' && activeRouteName === 'MainMenuScreen') ||
            (route.name === 'Harjoitus' &&
              activeRouteName === 'QuizMainScreen') ||
            (route.name === 'Kysely' &&
              activeRouteName === 'MainQuestionnaireScreen') ||
            (route.name === 'Kehitys' &&
              activeRouteName === 'PlanMainScreen') ||
            (route.name === 'Kalenteri' &&
              activeRouteName === 'CalendarWeekScreen') ||
            (route.name === 'Profiili' && activeRouteName === 'ProfileScreen');

          return (
            <Pressable
              key={route.name}
              onPress={() => {
                if (route.name === 'Koti') {
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Koti' }],
                  });
                } else {
                  navigation.navigate('Koti', {
                    screen: {
                      Harjoitus: 'QuizMainScreen',
                      Kysely: 'MainQuestionnaireScreen',
                      Kehitys: 'PlanMainScreen',
                      Kalenteri: 'CalendarWeekScreen',
                      Profiili: 'ProfileScreen',
                    }[route.name],
                  });
                }
              }}
              disabled={isActive}
              style={({ pressed }) => [
                { opacity: pressed ? 0.5 : 1 },
                styles.tabButton,
              ]}
            >
              <Ionicons
                name={icons[route.name as keyof typeof icons]}
                size={24}
                color={isActive ? '#007AFF' : 'gray'}
              />
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {route.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  };

  return (
    <Tab.Navigator tabBar={(props) => <BottomTab {...props} />}>
      <Tab.Screen
        name="Koti"
        component={HomeStackScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Harjoitus"
        component={HomeStackScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Kysely"
        component={HomeStackScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Kehitys"
        component={HomeStackScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Kalenteri"
        component={HomeStackScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Profiili"
        component={HomeStackScreen}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderColor: '#dcdcdc',
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -3 },
  },
  tabButton: {
    alignItems: 'center',
    flex: 1,
  },
  tabText: {
    fontSize: 12,
    color: 'gray',
    marginTop: 3,
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});
