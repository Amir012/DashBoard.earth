import * as Linking from 'expo-linking';
// npx uri-scheme open exp://10.0.0.66:19000/--/Root/discover/ActionScreen/dc9313bc-d2f7-4cf1-2534-e643f0b568a3 --ios

export default {
  prefixes: [Linking.makeUrl('/')],
  config: {
    screens: {
      Root: {
        path: '',
        screens: {
          discover: {
            path: '',
            screens: {
              ActionScreen: {
                path: 'Root/discover/ActionScreen/:id',
              },
            },
          },
          dashboard: {
            path: 'Root/dashboard',
          },
        },
      },
    },
  },
};
