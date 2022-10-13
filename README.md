# Dashboard.Earth React Native with Expo

## Overview

Dashboard.Earth creates mobile apps for iOS and Android using React Native with Expo.  Expo is a React Native build system that handles platform specific configuration, App building and signing, and generally makes it much easier to create apps for both platforms with a single JS or Typescript codebase.

Expo docs can be found here: https://docs.expo.dev/ 

## Running the Android and iOS Apps Locally

Requirements:
NodeJS 16.17.1

*You can use Node Version Manager, or ASDF version manager.  a `.tool-versions` file is included for ASDF that sets the NodeJS version.*

Pre-requisite - Install the Expo cli:
```
npm install --global expo-cli
```

We use Yarn to manage project dependencies.  Once you've cloned this repo to your local machine, run `yarn` to install all required packages and dependencies, then `expo start` to start the expo development tools.  To learn more about Expo, visit: https://expo.dev/tools

*NOTE: It is not recommended to use multiple package management systems locally in the same project.  We use Yarn for this, so using NPM to install local packages is a bad idea and can cause conflicts.  In other words, you will still need NPM to install global tools like Yarn, Expo CLI, EAS CLI, etc.  Installing with NPM when using the --global flag does not affect the local packages, but without it there can be issues.  Use Yarn for local stuff.*

First run `yarn` to install dependencies, then run `expo start` to start expo:

```
yarn

expo start
```

Once expo is running, pressing `i` will launch the current app in iOS simulator on the local machine, pressing `a` will launch the app in Android emulator.

If the user has the Expo Go application running on a device that is connected to the same local network, the user can also choose the "scan QR code" or enter the local URL address provided in the terminal to run the app on an actual device.

To get the Expo Go app, visit: https://expo.dev/client

iOS simulator requires xcode developer tools. More info: https://docs.expo.dev/workflow/ios-simulator/

Android Emulator requires Android Studio.  More info: https://docs.expo.dev/workflow/android-studio-emulator/

*NOTE: Yarn must be run anytime we add or remove a local package.  Once Expo is running, saving code changes will hot reload the app running in Expo Go on local devices and in application simulators, however when adding or removing packages Expo may need to be stopped and restarted.  Sometimes these changes also require the Expo GO app in simulators or on local devices to be restarted.  `CMD r` will restart Expo Go, but sometimes gets stuck.  `CMD CTRL z` will open
Expo Go tools, once opened there is a button to restart the application.*

## Making Builds For Testing and Production
We use Expo EAS (Expo Application Services) to create builds for testing and for deployment to production.  We generate 2 types of binary build files, `.ipa` files for iOS, and `.apk` files for Android.  

*NOTE: `.apk` is an older format, Android is now also using `.aab` (android app bundle) format.  We have not switched to this format yet, but Expo EAS can generate these .aab files, and we should test that format and start using it eventually.

Expo EAS has it's own CLI, which you need to install in order to create builds:
```
npm install --global expo-cli
```

## Making Builds for iOS and Android
Before making builds, you will need the proper credentials.  You will need developer access to the DBE Expo account.  You will first need to make your own Expo account here: https://expo.dev/ 

Once you have signed up and have your own account, you will need to request a DBE admin member of Expo to add you to the `dashboard` organization account.  joris@dashboard.earth or ops@dashboard.earth can help you with that if there is not another admin developer available to add you.

Since Expo can generate both iOS and Android binaries, and these two platforms have different rules for securely signing builds, there are different requirements for making builds.

### Android
For Android builds you do not need to have further credentials to make builds, although you will need them to submit builds for production.  With only Expo credentials and access to the Expo dashboard Organization account, you will be able to create .apk files, which can be installed directly on any Android device for testing.

### iOS
For iOS builds, Expo requires the user authenticate their Appstore Connect account.  To be added as a developer in Appstore Connect, contact a developer with admin access or request access from joris@dashboard.earth or ops@dashboard.earth.  Once a `.api` binary build file is generated with EAS build, the binary must be downloaded, and then uploaded to AppStore Connect with the Apple transporter application (can be installed on a mac via the appstore).

*NOTE: EAS provides an automatic submission function `EAS submit` that can automatically build then upload to AppStore Connect and the Google Play Console.  Since we have just recently migrated to EAS, this functionality has not been tested and we are still uploading builds manually for the time being.  In the future this should be figured out and tested, as it will unlock CICD processes that can be triggered via github actions.  It would be a great improvement to the build process if it were automated based on commits in github.

We use scripts defined in `package.json` to create builds.  To review all the scripts and their commands and flags, also to adjust values for a given build, see the `scripts` object in package.json.

An example build command using a script:
```
yarn build-android
```
Will execute the following command, as seen in the `scripts` object in the `package.json` file:
```
eas build -p android --profile development
```
-p definds the target build platform, and --profile defines which build profile to use, which are defined in the `eas.json` file.

### eas.json and Release Channels
Release channels are defined in the `eas.json` file.  This file contains the different configurations for each build profile, including the `channel` for each build profile.  This defines the channel that will be targeted when using EAS Update, more details in the EAS Update section.  The important thing to note for now is that care should be used when assigning the channel, because all builds with the same channel will be updated over the air whenever EAS Update is run targeting that specific channel.  This can be especially dangerous with production builds.  For this reason we use unique channels based on the application version number.  This is a safety measure to prevent accidental updates to the live production application.

### app.json - Application Configs and Version Numbers
The `app.json` file contains all of the global application configuration details.  Do not edit these unless you know what you are doing, they can affect many parts of the app, integrations, and even which Expo account the builds will be published to.

If you know what you are doing, then the parts that you should edit as needed are most likely the `expo.version`, `ios.buildNumber`, & the `android.versionCode`.  `expo.version` is the version number for the app, and will look something like `4.0.3` where we have `major.minor.patch` numbers.  To keep things simple, we make the `version` and the `android.versionCode` use the same number, even though they are formatted differently.  If version == `4.0.3`, then android.versionCode should be `403`.  This is not required, it is a stylistic choice I have made for sanity and simplicity.  I also use the version number for the build numbers in the appstores, also for simplicity only.  

Also in `app.json` you will find `expo.extra.production`, which is a boolean value that is used as an application constant to determine which database API to use, and also which analytics endpoint.  If true, then the production API is used, if false then the staging API is used.

*NOTE: This is currently being re-evaluated by the development team, as since he update to EAS, environment values should be defined differently to support the different build profiles defined in eas.json.  There are differences in the way the app.json values are bundled into the application manifest based on the build profile used.  We are currently using the development build profile for all builds as a work around for this, but it is not correct to do so.*


