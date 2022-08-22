import Constants from 'expo-constants';

type Location = {
  latitude: number;
  longitude: number;
}

/**
 * @param zipCode
 */
const zipCodeToLocation = (zipCode: string|number): Promise<Location|null> => {
  const request = `https://www.zipcodeapi.com/rest/${Constants.manifest.extra.zipCodeApiKey}/info.json/${zipCode}/degrees`;
  return new Promise((resolve) => {
    fetch(request)
      .then((response) => response.json())
      .then((responseJson) => {
        resolve({
          "latitude": responseJson.lat,
          "longitude": responseJson.lng,
        });
      })
      .catch(() => {
        resolve(null);
      });
  });
};

export default zipCodeToLocation;