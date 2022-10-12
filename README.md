# dashboard.earth react native

## Quick Start: Running the Mobile App

Requirements:
NodeJS 16.17.1
*You can use Node Version Manager, or ASDF version manager.  a `.tool-versions` file is included for ASDF that sets the NodeJS version.*

Pre-requisites:
Install the Expo cli:
```
npm install --global expo-cli
```

We use Yarn to manage project dependencies.  Once you've cloned this repo to your local machine, run `yarn` to install all required packages and dependencies, then `expo start` to start the expo development tools.  To learn more about Expo, visit: https://expo.dev/tools

*It is not recommended to use multiple package management systems locally in the same project.  We use Yarn for this, so using NPM to install local packages is a bad idea and can cause conflicts.  In other words, you will still need NPM to install global tools like Yarn, Expo CLI, EAS CLI, etc.  Installing with NPM when using the --global flag does not affect the local packages, but without it there can be issues.  Use Yarn for local stuff.*

```
yarn

expo start
```

Yarn must be run anytime we add or remove a package.  Once Expo is running, saving code changes will hot reload the app running in Expo Go on local devices and in application simulators.



Once expo is running, pressing `i` will launch the current app in iOS simulator on the local machine, pressing `a` will launch the app in Android emulator.

If the user has the Expo Go application running on a device that is connected to the same local network, the user can also choose the "scan QR code" or enter the local URL address provided in the terminal to run the app on an actual device.

To get the Expo Go app, visit: https://expo.dev/client

