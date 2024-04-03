module.exports = function (api) {
  api.cache(true);

  const moduleResolverConfig = {
    alias: {},
  };

  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],
          extensions: [".js", ".ts", ".tsx", ".jsx", ".json"],
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
