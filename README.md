This repository presents selected examples from a project I worked on.
The application was developed during my studies by a small team for a real startup client. I served as one of the main developers from the midpoint of the project through completion.
Among the various client projects I’ve contributed to, this is the one I am permitted to showcase—primarily because it was never released and was eventually discontinued.

As of February 2026, I have updated the application and adapted it to run as a local standalone version without API calls. Some non-optimal code patterns or comments may remain, as the restoration was completed under time constraints.

Public display has been authorized by the former owner.

If necessary, you may further contact me with:
tino.teittinen@gmail.com

## Getting Started

These instructions will get you a copy of the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/en/download/)

One of the options below:

- [expo Android physical](https://play.google.com/store/apps/details?id=host.exp.exponent&hl=en) - installed on your android device for development.
- [expo Android emulator]()- When the app and the emulator are running, typing `a` on the cmd/shell will install expo automatically.
- [expo iOS](https://apps.apple.com/fi/app/expo-go/id982107779?l=fi=) - installed on your apple device for development purposes.

### Installing

- Make sure _node.js_ is installed, navigate to your the project directory and install the project prerequisites with:

`npm i`

### Starting the app

- Metro is run from the app root folder:
  `npm start`

### Using the app

- [`On simulated Android device`] Type `a` while the `npm start` lists the options. Simulated device starts the app automatically. If expo was not installed, it will also be installed automatically.

- [`On physical Android device`] Install Expo Go from android store. Start the Expo Go application and scan the QR code that appears in the cmd/shell after `npm start` command.

- [`On physical iOS device`] Open the devices camera and read the QR code. Expo Go must be installed and registered
