import * as mime from "react-native-mime-types";
// @ts-expect-error Could not find a declaration file for module 'apollo-upload-client'. Current @type is empty
import { ReactNativeFile as RNFile } from "apollo-upload-client";

export type ReactNativeFile = {
  uri: string;
  name: string;
  type: string;
};

export const generateRNFile = (uri: any, name: any): ReactNativeFile => {
  return uri
    ? new RNFile({
        uri,
        type: mime.lookup(uri) || "image",
        name,
      })
    : null;
};
