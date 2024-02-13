import Colors from "constants/Colors";
import { useRef, useState } from "react";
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
import Close from "../../../assets/svg/Close.svg";

interface MarkerInterface {
  latitude: number;
  longitude: number;
  title?: string;
  description?: string;
  address?: string;
  website?: string;
  phone?: string;
  hours?: string;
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
    address: "10241 Balboa Blvd, Northridge, CA 91325",
    description: "Waste management service",
    website: "https://www.lacitysan.org/safecenters",
    phone: "8007732489",
    hours: "Saturday - Sunday 9:00am - 3:00pm",
    id: "1",
  },
  {
    latitude: 34.2376305,
    longitude: -118.3740217,
    title: "Randall Street SAFE Center - LA Sanitation & Environment",
    description: "Recycling center",
    address: "11025 Randall St, Sun Valley, CA 91352",
    website: "http://lacitysan.org/safecenters",
    phone: "8007732489",
    hours: "Saturday - Sunday 9:00am - 3:00pm",
    id: "2",
  },
  {
    latitude: 34.139127,
    longitude: -118.276488,
    title: "Los Angeles-Glendale SAFE Center - LA Sanitation & Environment",
    address: "10241 Balboa Blvd, Northridge, CA 91325",
    description: "Government office",
    website: "http://www.lacitysan.org/safecenters",
    phone: "8007732489",
    hours: "Saturday - Sunday 9:00am - 3:00pm",
    id: "3",
  },
  {
    latitude: 34.0683371,
    longitude: -118.4506912,
    title: "UCLA SAFE Center - LA Sanitation & Environment",
    address: "550 Charles E Young Drive West, Los Angeles, CA 90095",
    description: "Waste management service",
    website: "http://www.lacitysan.org/safecenters",
    phone: "8007732489",
    hours: "Saturday - Sunday 9:00am - 3:00pm",
    id: "4",
  },
  {
    latitude: 34.0804204,
    longitude: -118.4944445,
    title: "Washington Boulevard SAFE Center - LA Sanitation & Environment",
    address: "2649 E Washington Blvd, Los Angeles, CA 90021",
    description: "Waste management service",
    website: "https://www.lacitysan.org/safecenters",
    phone: "8007732489",
    hours: "Saturday - Sunday 9:00am - 3:00pm",
    id: "5",
  },
  {
    latitude: 33.9860991,
    longitude: -118.1460413,
    title: "Homeboy Electronics Recycling",
    address: "6433 Canning St, Commerce, CA 90040",
    description: "Waste management service",
    website: "http://www.homeboyrecycling.com/",
    phone: "3232223322",
    hours: "Wednesday - Friday 10:00am - 3:00pm",
    id: "6",
  },
  {
    latitude: 33.9305386,
    longitude: -118.4360115,
    title: "Hyperion SAFE Center",
    address: "7660 W Imperial Hwy B, Playa Del Rey, CA 90293",
    description: "Waste management service",
    website: "https://www.lacitysan.org/safecenters",
    phone: "8007732489",
    hours: "Saturday - Sunday 9:00am - 3:00pm",
    id: "8",
  },
  {
    latitude: 33.7576801,
    longitude: -118.2921837,
    title: "Gaffey Street SAFE Center - LA Sanitation & Environment",
    address: "1400 N Gaffey St, San Pedro, CA 90731",
    description: "Waste management service",
    website: "https://www.lacitysan.org/safecenters",
    phone: "8007732489",
    hours: "Saturday - Sunday 9:00am - 3:00pm",
    id: "9",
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

const EWasteMap = () => {
  const [region, setRegion] = useState<MapRegion>(initalRegion);
  const [selectedMarker, setSelectedMarker] =
    useState<MarkerInterface | null>();
  const onMarkerPress = (marker: MarkerInterface) => {
    setRegion({
      ...region,
      latitude: marker.latitude,
      longitude: marker.longitude,
    });
    setSelectedMarker(marker);
  };

  const openGoogleMaps = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    const url = Platform.select({
      ios: `comgooglemaps://?daddr=${encodedAddress}`,
      android: `geo:0,0?q=${encodedAddress}`,
    }) ?? "";

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          if (Platform.OS === "ios") {
            const scheme = "maps:0,0?q=";
            const url = `${scheme}${encodedAddress}`;
            return Linking.openURL(url);
          }
          
          Alert.alert("Can't open this URL");
        }
      })
      .catch((err) => console.error("An error occurred", err));
  };

  return (
    <View style={{flex: 1}}>
      <View style={{ flex: 1 }}>
        <MapView
          onMapReady={() => {}}
          onPress={() => {}}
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
                    pinColor={selectedMarker?.id === marker.id ? "blue" : "red"}
                    onPress={(event) => {
                      onMarkerPress(marker);
                    }}
                  ></Marker>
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
      {selectedMarker && (
        <View
          style={{
            position: "absolute",
            height: 270,
            bottom: 0,
            left: 0,
            right: 0,
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            backgroundColor: Colors.white,
          }}
        >
          <View style={{ paddingTop: 8, paddingLeft: 4 }}>
            <Pressable onPress={() => setSelectedMarker(null)}>
              <Close />
            </Pressable>
          </View>
          <View style={{ paddingHorizontal: 8, paddingTop: 8 }}>
            <View
              style={{
                justifyContent: "center",
                paddingTop: 10,
                paddingHorizontal: 10,
              }}
            >
              <Text
                style={{
                  fontFamily: "gilroy-semibold",
                  fontSize: 19,
                  color: Colors.black,
                }}
              >
                {selectedMarker.title}
              </Text>
            </View>
            <View
              style={{
                justifyContent: "center",
                paddingTop: 10,
                paddingHorizontal: 10,
              }}
            >
              <Text
                style={{
                  fontFamily: "gilroy-semibold",
                  fontSize: 19,
                  color: "#737373",
                }}
              >
                {selectedMarker.address}
              </Text>
            </View>
            <View
              style={{
                justifyContent: "center",
                paddingTop: 10,
                paddingHorizontal: 10,
              }}
            >
              <Text
                style={{
                  fontFamily: "gilroy-semibold",
                  fontSize: 16,
                  color: "#737373",
                }}
              >
                Hours: {selectedMarker.hours}
              </Text>
            </View>
            <View
              style={{
                paddingTop: 20,
              }}
            >
              <Pressable
                onPress={() =>
                  openGoogleMaps(selectedMarker.address || "")
                }
              >
                <Text
                  style={{
                    fontFamily: "gilroy-semibold",
                    fontSize: 19,
                    color: "#2B7BFF",
                    textAlign: "center",
                    padding: 10,
                  }}
                >
                  Get Directions
                </Text>
              </Pressable>
              <Pressable
                onPress={() => Linking.openURL(`tel:${selectedMarker.phone}`)}
              >
                <Text
                  style={{
                    fontFamily: "gilroy-semibold",
                    fontSize: 19,
                    color: "#2B7BFF",
                    textAlign: "center",
                    padding: 10,
                  }}
                >
                  Call {selectedMarker.phone}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default EWasteMap;
