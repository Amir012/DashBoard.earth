import Foundation
import UserNotifications
import CioTracking
import CioMessagingPushAPN

@objc
public class NotificationServicePushHandler : NSObject {

    public override init() {}

    @objc(didReceive:withContentHandler:)
    public func didReceive(_ request: UNNotificationRequest, withContentHandler contentHandler: @escaping (UNNotificationContent) -> Void) {

      let siteId = RNCConfig.env(for: "CUSTOMER_SITEID") ?? ""
      let apiKey = RNCConfig.env(for: "CUSTOMER_APIKEY") ?? ""
      CustomerIO.initialize(siteId: siteId, apiKey: apiKey, region: .US) { config in
        config.autoTrackDeviceAttributes = true
        config.logLevel = .debug
      }
      MessagingPush.shared.didReceive(request, withContentHandler: contentHandler)
    }

    @objc(serviceExtensionTimeWillExpire)
    public func serviceExtensionTimeWillExpire() {
        MessagingPush.shared.serviceExtensionTimeWillExpire()
    }
}
