# Dashboard.Earth mobile app

Dashboard.Earth is a mobile app that allows users to perform climate actions and recieve rewards. On Dashboard.Earth, you can be an agent of change in solving the climate crisis. From composting your food scraps, to safely disposing your old electronics, to eating plant-based meals and using car-free transportation, use Dashboard.Earth log your climate actions and keep track of your progress.

## Overview

Dashboard.Earth is a mobile for iOS and Android built with React Native with Expo and uses GraphQL for communicating with the backend.

React native: https://reactnative.dev/docs/environment-setup
Expo docs: https://docs.expo.dev/ 

## Running the Android and iOS Apps Locally

Requirements:
- MacOS
- XCode
- NodeJS 18

React Native apps may target iOS 13.4 and Android 5.0 (API 21) or newer.

#Getting started

Setting up macOS environment - https://www.notion.so/Mobile-Engineer-onboarding-72b8ab1142144f439d71afb05c5bd4f5

## Install NVM

NVM is recommended for 
Run following command in the terminal `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.1/install.sh | bash`

## Install Node & Yarn

```
nvm install 18
nvm use node
npm install --location=global yarn
```

## Install Homebrew

`/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`

- Run **brew doctor** to validate the installation.
- Fix any errors until output reads: **Your system is ready to brew.**
    - If you get an error about XCode Command Line Tools not being updated, download the package installer from the Developer Portal to silence this error.

## Install rbenv

Install Ruby version manager

```
brew install rbenv ruby-build
rbenv init
```

Verify the installation with:

`curl -fsSL https://github.com/rbenv/rbenv-installer/raw/main/bin/rbenv-doctor | bash`

Add the following to your zsh or bash profile:

`eval "$(rbenv init - zsh)`

## Install the Ruby version:

```
rbenv install 3.1.4
rbenv global 3.1.4
```

## Install Bundler

Install ruby gems manager, to syncronize ruby dependnecies between different environments

`gem install bundler`


## Install Watchman**

`brew install watchman`

## Setup up Dashboard.Earth project

- Clone this repo
- Run `yarn` in the root folder
- Run the following command in the terminal

`cd ios && bundle exec pod install --repo-update`
- Navigate to the root folder and run yarn ios-stage and yarn android-stage to test the app
- Additionaly you can run expo start to start packager separaterly

*NOTE: It is not recommended to use multiple package management systems locally in the same project.  We use Yarn for this, so using NPM to install local packages is a bad idea and can cause conflicts.  In other words, you will still need NPM to install global tools like Yarn, Expo CLI, EAS CLI, etc.  Installing with NPM when using the --global flag does not affect the local packages, but without it there can be issues.  Use Yarn for local stuff.*


Once expo is running, pressing `i` will launch the current app in iOS simulator on the local machine, pressing `a` will launch the app in Android emulator.

iOS simulator requires xcode developer tools. More info: https://docs.expo.dev/workflow/ios-simulator/

Android Emulator requires Android Studio.  More info: https://docs.expo.dev/workflow/android-studio-emulator/

*NOTE: Yarn must be run anytime we add or remove a local package.  Once Expo is running, saving code changes will hot reload the app running in Expo Go on local devices and in application simulators, however when adding or removing packages Expo may need to be stopped and restarted.  Sometimes these changes also require the Expo GO app in simulators or on local devices to be restarted.  `CMD r` will restart Expo Go, but sometimes gets stuck.  `CMD CTRL z` will open
Expo Go tools, once opened there is a button to restart the application.*

## Making Builds For Testing and Production
We use Expo EAS (Expo Application Services) to create builds for testing and for deployment to production.  We generate 2 types of binary build files, `.ipa` files for iOS, and `.apk` files for Android.  

*NOTE: `.apk` is an older format, Android is now also using `.aab` (android app bundle) format.  We have not switched to this format yet, but Expo EAS can generate these .aab files, and we should test that format and start using it eventually.

## Making Builds for iOS and Android
Before making builds, you will need the proper credentials.  You will need developer access to the DBE Expo account.  You will first need to make your own Expo account here: https://expo.dev/ 

Once you have signed up and have your own account, you will need to request a DBE admin member of Expo to add you to the `dashboard` organization account.  joris@dashboard.earth or ops@dashboard.earth can help you with that if there is not another admin developer available to add you.

Since Expo can generate both iOS and Android binaries, and these two platforms have different rules for securely signing builds, there are different requirements for making builds.

### Android
For Android builds you do not need to have further credentials to make builds, although you will need them to submit builds for production.  With only Expo credentials and access to the Expo dashboard Organization account, you will be able to create .apk files, which can be installed directly on any Android device for testing.

### iOS
For iOS builds, Expo requires the user authenticate their Appstore Connect account.  To be added as a developer in Appstore Connect, contact a developer with admin access or request access from joris@dashboard.earth or ops@dashboard.earth.  Once a `.api` binary build file is generated with EAS build, the binary must be downloaded, and then uploaded to AppStore Connect with the Apple Transporter application (can be installed on a mac via the appstore).

Apple Transporter App: https://apps.apple.com/us/app/transporter/id1450874784?mt=12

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

Dashboard.Earth while making Android and iOS apps, does most of our user acceptance testing with iOS testflight builds (builds submitted to AppStore Connect with the Transporter App).  To this end, for each sprint we create two testflight builds for testing - one that points to the staging API enpoint, and one that points to the production API endpoint. Each build for a given sprint will have it's own version number.  This should stay the same for each build for that sprint's release, so the staging testflight may be version 4.0.3(1), while the production testflight would then be version 4.0.3(2) where version is defined by `expo.version` and (1) and (2) are the `ios.buildNumber` in `app.json`.

Configuring production/staging is done in the `app.json` file where you will find `expo.extra.production`, which is a boolean value that is used as an application constant to determine which database API to use, and also which analytics endpoint.  If `true`, then the production API is used, if `false` then the staging API is used.

*NOTE: This is currently being re-evaluated by the development team, as since he update to EAS, environment values should be defined differently to support the different build profiles defined in eas.json.  There are differences in the way the app.json values are bundled into the application manifest based on the build profile used.  We are currently using the development build profile for all builds as a work around for this, but it is not correct to do so.*

### EAS Update: Updating Expo builds over the air

Expo provides the ability to udate the code and application resources in a given build over the air, meaning the build can be updated from a branch on the expo server without submitting a new appstore binary.  This is very handy for testing, as appstore submission takes time and app reviews are out of our control.  This over the air updating is done via EAS update.  An update will target a specific channel as defined in `eas.json` for the build profile.  At this time we only use the `development` build profile, but hopefully when configured correctly we will use `production` as well.  Right now using the production build profile does not include the `expo.extra.production` app constant, and so cannot be used without unintended consequences.

To update all the builds in both iOS and Android for a given channel, we use a script in `package.json`.  This should be updated to target the correct build channel you want to update.

```
eas update --branch staging-403
```
this would update any build that was generated with the channel set to `staging-403`. 

To learn more about EAS update: https://docs.expo.dev/build/updates/


### Production Builds

Making production builds is basically the same as making testing builds, but with specific settings in `app.json` and `eas.json`.  Once user acceptance testing and regression testing is completed, and the testflight build pointed at the production API has been approved for deployment, a new final testflight build must be created.  This is because although we can update an existing build with EAS Update, the updated application is not loaded for the user unless they hard restart the app on their device.  This means that in a live production application, on first opening the app the user would get the old version of the app until they closed and re-opened the app.  This is no good.  So - we make a fresh build for production that includes any bug fixes and updates derived from testing, and submit this final build to the appstores, then submit them.

*NOTE: It is possible to detect EAS updates, and force refresh the app so that users do not ever see the outdated version of the app, even if it has been updated after they installed.  This work is in progress, and will make things much easier, because we could even circumvent the need to submit new binaries for prod releases in most cases.*

These final production builds for a given sprint or dev cycle should have their own channel set, so that OTA updates do not accidentally update incorrect builds.  This is in the format `production-403-final` and should be set in `eas.json` on the development build profile, since that is currently the only one we use for all builds pending a proper implementation of app constants for EAS.

## Front-end Integrations

Miro board visualization of integration flows: https://miro.com/app/board/uXjVPMyUdEM=/?share_link_id=256589464515

All of our current integrations are using the classic Expo wrapped integration model, and will need to be updated to use the EAS integration model which allows direct React Native integrations.  We are now using Expo SDK 45 which is transitional and allows both models, but to progress to SDK 46 and beyond we will need to migrate all integrations to the direct React Native package model.

For admin access to any integration, contact ops@dashboard.earth or joris@dashboard.earth.

We have several existing integrations in our mobile apps:

- Mixpanel https://mixpanel.com/home/
Mixpanel is our primary analytics integration.  Whenever we build features there will always be an update to required events and user profile properties in mixpanel.  We use a google sheet to record existing and required updates:  https://docs.google.com/spreadsheets/d/1VyC2-JZuqCzCIZnkgTHVUja9idZ--GvqTSRNVDhQOcs/edit?usp=sharing
*NOTE: Since our initial implementation, mixpanl has changed their API and the Expo classic expo wrapped integration is no longer maintained so has not been updated to accomodate the API changes.  Mixpanel will need to be re-integrated as a direct React Native package, which is maintained actively.  This is required before we can progress beyond Expo SDK 45.*

- Segment https://segment.com/
We use Segment because Customer.io did not have an Expo integration at the time we implemented it.  Segment passes through events to Customer.io.
*Note: In Expo EAS we can use the React Native integration for Customer.io directly, and in fact that is the correct way, and will need to be updated in order to progress beyond Expo SDK 45.  SDK 45 is transitional and allows Expo classic style expo wrapped integrations, and direct React Native integrations.  SDK 46 and beyond does not allow classic expo wrapped integrations.  After this is completed, Segment will no longer be required.*

- Branch https://branch.io/
We use Branch to create and manage deep links into the mobile application, and indicate which content to display once a link is tapped or clicked on desktop.  We have both a classic Expo wrapped package integration, and also use the Branch API directly to generate share deep links from within the app.
