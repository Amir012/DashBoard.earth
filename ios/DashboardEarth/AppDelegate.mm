#import "AppDelegate.h"
#import <GoogleMaps/GoogleMaps.h>

#import <React/RCTBridge.h>
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>
#import <React/RCTLinkingManager.h>
#import <React/RCTConvert.h>

#import <Firebase.h>

#import "ExpoModulesCore-Swift.h"
#import "DashboardEarth-Swift.h"
#import <AuthenticationServices/AuthenticationServices.h>
#import <SafariServices/SafariServices.h>
#import <FBSDKCoreKit/FBSDKCoreKit-swift.h> //Custom Add For FB
#import <RNBranch/RNBranch.h>
#import <BranchSDK/Branch.h>
#import "RNCConfig.h"
#import <RNCPushNotificationIOS.h>
#import <ExpoModulesCore-Swift.h>
#import <RNAppsFlyer.h>

@implementation AppDelegate

DashboardEarthPushNotificationsHandler* notificationHandler = [[DashboardEarthPushNotificationsHandler alloc] init];

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  [FIRApp configure];
  
  NSString *plistPath = [[NSBundle mainBundle] pathForResource:@"GoogleService-Info" ofType:@"plist"];
  NSDictionary *plistContent = [NSDictionary dictionaryWithContentsOfFile:plistPath];
  id value = [plistContent objectForKey:@"API_KEY"];

  [GMSServices provideAPIKey:value];
  
//Custom Add For FB
  [[FBSDKApplicationDelegate sharedInstance] application:application
                       didFinishLaunchingWithOptions:launchOptions];
  
  // Uncomment this line to use the test key instead of the live one.
  // [RNBranch useTestInstance];
  
  NSString *apiKey = [RNCConfig envFor:@"MIXPANEL_API_KEY"];
  MixpanelUtil* util = [[MixpanelUtil alloc] init];
  [util initializeMixpanelWithToken:apiKey];
  
  NSString* distinctId = [util getDistinctID];
  [RNBranch.branch checkPasteboardOnInstall];
  [RNBranch.branch setRequestMetadataKey:@"$mixpanel_distinct_id" value:distinctId];
  [RNBranch initSessionWithLaunchOptions:launchOptions isReferrable:YES];
  
  self.moduleName = @"main";

  // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.
  self.initialProps = @{};

  [notificationHandler setupCustomerIOClickHandling:self];
  
  return [super application:application didFinishLaunchingWithOptions:launchOptions];
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self getBundleURL];
}

- (NSURL *)getBundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@".expo/.virtual-metro-entry"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

// Linking API
- (BOOL)application:(UIApplication *)application openURL:(NSURL *)url options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options {
  [RNBranch application:application openURL:url options:options];
  
  [[AppsFlyerAttribution shared] handleOpenUrl:url options:options];
  
  if ([[FBSDKApplicationDelegate sharedInstance] application:application openURL:url options:options]) {
    return YES;
  }
  
  if ([RCTLinkingManager application:application openURL:url options:options]) {
    return YES;
  }

  return [super application:application openURL:url options:options];
}

// Universal Links
- (BOOL)application:(UIApplication *)application continueUserActivity:(nonnull NSUserActivity *)userActivity restorationHandler:(nonnull void (^)(NSArray<id<UIUserActivityRestoring>> * _Nullable))restorationHandler {
  BOOL result = [RCTLinkingManager application:application continueUserActivity:userActivity restorationHandler:restorationHandler];
  
  [[AppsFlyerAttribution shared] continueUserActivity:userActivity restorationHandler:restorationHandler];
  [RNBranch continueUserActivity:userActivity];
  
  return [super application:application continueUserActivity:userActivity restorationHandler:restorationHandler] || result;
}

// Explicitly define remote notification delegates to ensure compatibility with some third-party libraries
- (void)application:(UIApplication *)application didRegisterForRemoteNotificationsWithDeviceToken:(NSData *)deviceToken
{
  [[AppsFlyerLib shared] registerUninstall:deviceToken];
  [notificationHandler application:application deviceToken:deviceToken];
}

- (void)userNotificationCenter:(UNUserNotificationCenter *)center
didReceiveNotificationResponse:(UNNotificationResponse *)response
         withCompletionHandler:(void (^)(void))completionHandler
{
  [notificationHandler userNotificationCenter:center didReceiveNotificationResponse:response withCompletionHandler:completionHandler];

  [RNCPushNotificationIOS didReceiveNotificationResponse:response];
}

-(void)userNotificationCenter:(UNUserNotificationCenter *)center willPresentNotification:(UNNotification *)notification withCompletionHandler:(void (^)(UNNotificationPresentationOptions options))completionHandler
{
  if (@available(iOS 14.0, *)) {
    completionHandler(UNNotificationPresentationOptionSound | UNNotificationPresentationOptionList | UNNotificationPresentationOptionBanner | UNNotificationPresentationOptionBadge);
  } else {
    // Fallback on earlier versions
  }
}

// Explicitly define remote notification delegates to ensure compatibility with some third-party libraries
- (void)application:(UIApplication *)application didFailToRegisterForRemoteNotificationsWithError:(NSError *)error
{
  [notificationHandler application:application error:error];
}

// Explicitly define remote notification delegates to ensure compatibility with some third-party libraries
- (void)application:(UIApplication *)application didReceiveRemoteNotification:(NSDictionary *)userInfo fetchCompletionHandler:(void (^)(UIBackgroundFetchResult))completionHandler
{
  [RNCPushNotificationIOS didReceiveRemoteNotification:userInfo fetchCompletionHandler:completionHandler];
}
@end
