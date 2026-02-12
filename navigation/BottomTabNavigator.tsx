import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StackActions } from '@react-navigation/native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { View, Image, StyleSheet, Alert } from 'react-native';
import HomeStackScreen from './HomeNavigator';
import { Colors, CommonStyles } from '../constants';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { NavigationContext } from './NavigationContext';

/* Map routenames to respective icons.
If at home screen then house icon is not rendered.*/
const Icon = ({
  iconName,
  isnotMainmenu,
}: {
  iconName: 'Home' | 'Back';
  isnotMainmenu: boolean | undefined;
}) => {
  switch (iconName) {
    case 'Home':
      if (!isnotMainmenu) {
        return (
          <Image
            source={require('../assets/images/icons/house.png')}
            style={[styles.menuIconStyle, { transform: [{ scale: 0.75 }] }]}
          />
        );
      } else {
        break;
      }
    case 'Back':
      if (!isnotMainmenu) {
        return (
          <Image
            source={require('../assets/images/icons/triangle.png')}
            style={[styles.menuIconStyle, { transform: [{ scale: 0.67 }] }]}
          />
        );
      }
    default:
      return <View style={styles.menuIconStyle}></View>;
  }
  return <></>;
};

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  /* Bottom tabs for homescreen and back buttons,
  both set to disabled when at the mainmenuscreen (home) */
  const BottomTab = ({ state, navigation }: BottomTabBarProps) => {
    const navContext = React.useContext(NavigationContext);
    const homeRoute = state.routes.find((route) => route.name === 'Home');
    const homeState = homeRoute?.state as { index?: number; key?: string };
    const homeStackKey = homeState?.key ?? homeRoute?.key;
    const homeCanGoBack = typeof homeState?.index === 'number' && homeState.index > 0;
    const canGoBack = Boolean(navContext?.back) || homeCanGoBack;

    /* Used to conditionally disable the bottom nav buttons
    routes[0] is the home stack screen, index 0 or undefined there means that there is not
    screen to go back to, meaning the homescreen is active */
    //const atHome = state.routes[0].state?.index == 0 || state.routes[0].state?.index == undefined;
    const atHome = navContext?.atHome;

    /* On the first open of the app, bottom tab is not shown */
    if (navContext?.firstOpen) return <></>;

    /* Use back function from navContext if set */
    const backFunction = navContext?.back
      ? navContext.back
      : () => {
          if (homeStackKey) {
            navigation.dispatch({ ...StackActions.pop(1), target: homeStackKey });
          }
        };

    React.useEffect(() => {
      navContext?.setCanGoBack(homeCanGoBack);
    }, [navContext, homeCanGoBack]);

    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          borderWidth: 1,
          borderColor: '#a5a5a5',
          backgroundColor: '#FFFFFF',
          paddingVertical: 6 * CommonStyles.scalableFontRatio,
          paddingHorizontal: '10%',
        }}
      >
        <TouchableOpacity
          extraButtonProps={{ rippleColor: Colors.white, exclusive: true }}
          onPress={() => {
            if (!navContext?.homeWarning)
              navigation.reset({
                index: 0,
                routes: [
                  {
                    name: 'Home',
                    params: { screen: 'MainMenuScreen' },
                  },
                ],
              });
            else {
              Alert.alert('Huomio!', navContext.homeWarning, [
                {
                  text: 'Peruuta',
                  onPress: () => {},
                  style: 'cancel',
                },
                {
                  text: 'Poistu',
                  onPress: () =>
                    navigation.reset({
                      index: 0,
                      routes: [
                        {
                          name: 'Home',
                          params: { screen: 'MainMenuScreen' },
                        },
                      ],
                    }),
                  style: 'destructive',
                },
              ]);
            }
          }}
          disabled={atHome}
        >
          <Icon isnotMainmenu={atHome} iconName={'Home'} />
        </TouchableOpacity>
        <TouchableOpacity
          extraButtonProps={{ rippleColor: Colors.white, exclusive: true }}
          onPress={() => {
            if (canGoBack) backFunction();
          }}
          disabled={atHome || !canGoBack}
        >
          <Icon isnotMainmenu={atHome} iconName={'Back'} />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BottomTab {...props} />}
    >
      <Tab.Screen name="Home" component={HomeStackScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  menuIconStyle: {
    alignSelf: 'center',
    width: 40 * CommonStyles.scalableFontRatio,
    height: 40 * CommonStyles.scalableFontRatio,
  },
});
