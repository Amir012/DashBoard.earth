import { LanguageTranslation } from "utils/LanguageData";

export const getClimateInterest = (language) => {
  return [
    {
      id: "1",
      Climate_interest: "compost",
      name: LanguageTranslation("CLIMATE_SELECTORS_ZERO_WASTE", language),
      image:require("../../../assets/images/Compost.png") ,
    },
    {
      id: "2",
      Climate_interest: "energy",
      name: LanguageTranslation("CLIMATE_SELECTORS_ENERGY", language),
      image: require("../../../assets/images/energy.png"),
    },
    {
      id: "3",
      Climate_interest: "water",
      name: LanguageTranslation("CLIMATE_SELECTORS_WATER", language),
      image: require("../../../assets/images/Frame48097556.png"),
    },
    {
      id: "4",
      Climate_interest: "climate_101",
      name: LanguageTranslation("CLIMATE_SELECTORS_CLIMATE_101", language),
      image: require("../../../assets/images/Frame48097557.png"),
    },
    {
      id: "5",
      Climate_interest: "gardening",
      name: LanguageTranslation("CLIMATE_SELECTORS_GARDENING", language),
      image: require("../../../assets/images/Garden.png"),
    },
    {
      id: "6",
      Climate_interest: "trees",
      name: LanguageTranslation("CLIMATE_SELECTORS_URBAN_COOLING", language),
      image:  require("../../../assets/images/trees.png"),
    },
    {
      id: "7",
      Climate_interest: "biodiversity",
      name: LanguageTranslation("CLIMATE_SELECTORS_BIODIVERSITY", language),
      image: require("../../../assets/images/Biodiversity.png"),
    },

    {
      id: "8",
      Climate_interest: "rebates",
      name: LanguageTranslation("CLIMATE_SELECTORS_REBATES", language),
      image: require("../../../assets/images/Rebatests.png"),
    },
  ];
};
