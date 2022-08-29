// Branch does not work in expo go!!  (local testing via simulator or on device via QR code)
// This means branch deeplinks will not work in local testing.  If you try to run the app
// with branch enabled on expo go, the app will error out with this wierd error:
// TypeError: null is not an object (evaluating 'RNBranch.STANDARD_EVENT_ADD_TO_CART')

// When testing locally comment the import, and uncomment the const reset to disable branch.io.
// Branch can only be tested in full expo builds.
// To test in a build, uncomment the import, and comment the const reset.
// save, and run the build.  The ipa and apk files will have working branch.io.

// TODO: find a way to auto detect expo go so we don't have to do this.
// let branch =  {getLatestReferringParams:()=>null};

// if(!__DEV__){
//  branch =require('react-native-branch');
// }

// export default  branch ;

import Constants from 'expo-constants';

var branchValue= null;
if (Constants.appOwnership === 'expo') {
   branchValue =  {getLatestReferringParams:()=>null};
}else{
  module.exports = require('react-native-branch')
}
export default branchValue;
