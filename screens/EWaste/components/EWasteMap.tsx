import Colors from "constants/Colors";
import { useState } from "react";
import {
  Dimensions,
  View,
  StyleSheet,
  Text,
  Platform,
  Linking,
  Alert,
  Pressable,
} from "react-native";
import MapView, { Callout, Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomHeader from "screens/Compost/Component/HeaderComponent";

interface MarkerInterface {
  latitude: number;
  longitude: number;
  title?: string;
  description?: string;
  id?: string;
}

export interface MapRegion {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

const markers: Array<MarkerInterface> = [
  {
    latitude: 34.2568681,
    longitude: -118.5052373,
    title: "Nicole Bernson SAFE Center - LA Sanitation & Environment",
    description: "10241 Balboa Blvd, Northridge, CA 91325",
    id: "1",
  },
  {
    latitude: 34.2376305,
    longitude: -118.3740217,
    title: "Randall Street SAFE Center - LA Sanitation & Environment",
    description: "11025 Randall St, Sun Valley, CA 91352",
    id: "2",
  },
  {
    latitude: 34.139127,
    longitude: -118.276488,
    title: "Los Angeles-Glendale SAFE Center - LA Sanitation & Environment",
    description: "4600 Colorado Blvd, Los Angeles, CA 90039",
    id: "3",
  },
  {
    latitude: 34.0683371,
    longitude: -118.4506912,
    title: "UCLA SAFE Center - LA Sanitation & Environment",
    description: "550 Charles E Young Drive West, Los Angeles, CA 90095",
    id: "4",
  },
  {
    latitude: 34.0804204,
    longitude: -118.4944445,
    title: "Washington Boulevard SAFE Center - LA Sanitation & Environment",
    description: "2649 E Washington Blvd, Los Angeles, CA 90021",
    id: "5",
  },
  {
    latitude: 33.9860991,
    longitude: -118.1460413,
    title: "Homeboy Electronics Recycling",
    description: "6433 Canning St, Commerce, CA 90040",
    id: "6",
  },
  {
    latitude: 33.9860991,
    longitude: -118.1460413,
    title: "Homeboy Electronics Recycling",
    description: "6433 Canning St, Commerce, CA 90040",
    id: "7",
  },
  {
    latitude: 34.0804204,
    longitude: -118.4944445,
    title: "Hyperion SAFE Center",
    description: "7660 W Imperial Hwy B, Playa Del Rey, CA 90293",
    id: "8",
  },
  {
    latitude: 33.9305386,
    longitude: -118.4360115,
    title: "Hyperion SAFE Center",
    description: "7660 W Imperial Hwy B, Playa Del Rey, CA 90293",
    id: "9",
  },
  {
    latitude: 33.9305386,
    longitude: -118.4360115,
    title: "Gaffey Street SAFE Center - LA Sanitation & Environment",
    description: "1400 N Gaffey St, San Pedro, CA 90731",
    id: "10",
  },
];

const { width, height } = Dimensions.get("window");

const ASPECT_RATIO = width / height;
const LATITUDE = 33.9583713;
const LONGITUDE = -118.2843313;
const LATITUDE_DELTA = 1;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

const initalRegion: MapRegion = {
  latitude: LATITUDE,
  longitude: LONGITUDE,
  latitudeDelta: LATITUDE_DELTA,
  longitudeDelta: LONGITUDE_DELTA,
};

interface EWasteMapProps {
  onBackPress: () => void;
}

const EWasteMap = ({ onBackPress }: EWasteMapProps) => {
  const [region, setRegion] = useState<MapRegion>(initalRegion);
  const onMarkerPress = (marker: MarkerInterface) => {
    setRegion({
      ...region,
      latitude: marker.latitude,
      longitude: marker.longitude,
    });
  };

  const openGoogleMaps = (lat: number, lng: number) => {
    const scheme = Platform.OS === "ios" ? "maps:" : "geo:";
    const url = `${scheme}//maps.google.com/maps?daddr=${lat},${lng}&amp;ll=`;

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          Alert.alert("Can't open this URL");
        }
      })
      .catch((err) => console.error("An error occurred", err));
  };

  return (
    <SafeAreaView style={{ backgroundColor: Colors.white, flex: 1 }}>
      <CustomHeader onBackPress={onBackPress} />
      <View style={{ flex: 1 }}>
        <MapView
          onMapReady={() => {}}
          provider={PROVIDER_GOOGLE}
          style={{ ...StyleSheet.absoluteFillObject }}
          region={region}
          showsUserLocation={true}
        >
          {markers && markers.length > 0
            ? markers.map((marker: MarkerInterface) => {
                return (
                  <Marker
                    key={marker.id}
                    coordinate={{
                      latitude: marker.latitude,
                      longitude: marker.longitude,
                    }}
                    title={marker.title}
                    description={marker.description}
                    onPress={(event) => {
                      onMarkerPress(marker);
                    }}
                  >
                  </Marker>
                );
              })
            : null}
        </MapView>
      </View>
      <View
        style={{ justifyContent: "center", alignItems: "center", height: 50 }}
      >
        <Text
          style={{
            fontFamily: "gilroy-semibold",
            fontSize: 16,
          }}
        >
          LA County e-waste sites
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default EWasteMap;
