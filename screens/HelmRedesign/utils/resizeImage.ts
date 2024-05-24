import { Image } from "react-native-image-crop-picker";
import * as ImageManipulator from "expo-image-manipulator";

export async function resizeImage(
  image: Image,
  max: number,
  min: number,
  source: "Camera" | "Library"
) {
  const width = image?.height <= image?.width ? max : min;
  const height = image?.height <= image?.width ? min : max;

  let manip: ImageManipulator.ImageResult;
  if (source === "Camera") {
    manip = await ImageManipulator.manipulateAsync(image.path, [
      { resize: { width, height } },
    ]);
  } else {
    manip = await ImageManipulator.manipulateAsync(
      image.sourceURL ?? image.path,
      [{ resize: { width, height } }]
    );
  }

  return manip;
}
