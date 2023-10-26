import Mixpanel

@objc public class MixpanelUtil: NSObject  {
    @objc public func initializeMixpanel(withToken token: String) {
      Mixpanel.initialize(token: token, trackAutomaticEvents: true)
    }
    
    // Get the distinct ID property
    @objc public func getDistinctID() -> String {
        let mixpanel = Mixpanel.mainInstance()
        return mixpanel.distinctId
    }
}
