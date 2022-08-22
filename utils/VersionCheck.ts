
const CompareVersion = (appVersion, checkUpdateVersion) => {
  if (appVersion === checkUpdateVersion) {
     return false;
  }
  var appVersion_components = appVersion?.split(".");
  var checkUpdateVersion_components = checkUpdateVersion?.split(".");
  var len = Math.min(appVersion_components?.length, checkUpdateVersion_components?.length);
    for (var i = 0; i < len; i++) {
      if (parseInt(checkUpdateVersion_components[i]) > parseInt(appVersion_components[i])) {
        return true;
      }
      if (parseInt(checkUpdateVersion_components[i]) < parseInt(appVersion_components[i])) {
        return false;
      }
  }
  return false
};

export default CompareVersion;
