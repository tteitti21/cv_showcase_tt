import React from 'react';
import type { ReactNode } from 'react';
import type { NavigationContextType } from '../types/Navigation.js';

/* Context handling custom navigation states
When setting back function, note that giving setState a function executes the function and uses
its return as new state.
To set function A as back function, call setBack(() => () => A()) OR setBack(() => A). 
If back state gets set to undefined, the setBack was likely called wrong. 
Call setBack(null) to return to standard back behaviour.
Setting back function here only changes the behaviour of the bottom tab back button, not
phones own button.
String set as homeWarning is displayed on an Alert to confirm the navigation to home screen. */

export const NavigationContext =
  React.createContext<NavigationContextType>(null);
export const NavigationContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [back, setBack] = React.useState<(() => void) | null>(null);
  const [homeWarning, setHomeWarning] = React.useState<string | null>(null);
  const [canGoBack, setCanGoBack] = React.useState<boolean>(false);
  const [atHome, setAtHome] = React.useState<boolean>(false);
  const [firstOpen, setFirstOpen] = React.useState<boolean>(false);
  return (
    <NavigationContext.Provider
      value={{
        back,
        setBack,
        homeWarning,
        canGoBack,
        setHomeWarning,
        setCanGoBack,
        atHome,
        setAtHome,
        firstOpen,
        setFirstOpen,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
};
