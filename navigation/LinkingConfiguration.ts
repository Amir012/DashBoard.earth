import * as Linking from 'expo-linking';
// npx uri-scheme open exp://192.168.13.26:19000/--/Root/discover/ActionScreen/dc4dcb63-76ed-4f1b-fad7-2027d7f8b106 --ios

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
