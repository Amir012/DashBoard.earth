#import <Foundation/Foundation.h>
#import <RCTAppDelegate.h>
#import <UIKit/UIKit.h>
#import <UserNotifications/UserNotifications.h>
#import <Expo/Expo.h>

@interface AppDelegate : EXAppDelegateWrapper<UIApplicationDelegate, RCTBridgeDelegate, UNUserNotificationCenterDelegate>

@end
