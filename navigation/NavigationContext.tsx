import React, { SetStateAction } from 'react';

/* Context handling custom navigation states
When setting back function, note that giving setState a function executes the function and uses
its return as new state.
To set function A as back function, call setBack(() => () => A()) OR setBack(() => A). 
If back state gets set to undefined, the setBack was likely called wrong. 
Call setBack(null) to return to standard back behaviour.
Setting back function here only changes the behaviour of the bottom tab back button, not
phones own button.
String set as homeWarning is displayed on an Alert to confirm the navigation to home screen. */

type NavigationContextType = {
  back: (() => void) | null;
  setBack: React.Dispatch<SetStateAction<(() => void) | null>>;
  homeWarning: string | null;
  atHome: boolean;
  firstOpen: boolean;
  setHomeWarning: React.Dispatch<SetStateAction<string | null>>;
  setAtHome: React.Dispatch<SetStateAction<boolean>>;
  setFirstOpen: React.Dispatch<SetStateAction<boolean>>;
} | null;

export const NavigationContext =
  React.createContext<NavigationContextType>(null);
export const NavigationContextProvider = ({
  children,
}: {
  children: JSX.Element | JSX.Element[];
}) => {
  const [back, setBack] = React.useState<(() => void) | null>(null);
  const [homeWarning, setHomeWarning] = React.useState<string | null>(null);
  const [atHome, setAtHome] = React.useState<boolean>(false);
  const [firstOpen, setFirstOpen] = React.useState<boolean>(false);
  return (
    <NavigationContext.Provider
      value={{
        back,
        setBack,
        homeWarning,
        setHomeWarning,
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
