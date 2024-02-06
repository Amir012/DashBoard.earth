import Colors from "constants/Colors";
import { Dimensions, View,  } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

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

const markers: Array<MarkerInterface> = [];

const {width, height} = Dimensions.get('window');

const ASPECT_RATIO = width / height;
const LATITUDE = 37.78825;
const LONGITUDE = -122.4324;
const LATITUDE_DELTA = 0.0922;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

const initalRegion: MapRegion = {
  latitude: LATITUDE,
  longitude: LONGITUDE,
  latitudeDelta: LATITUDE_DELTA,
  longitudeDelta: LONGITUDE_DELTA,
};

const EWasteMap = () => {
  return (
    <View style={{ backgroundColor: Colors.white, flex: 1 }}>
      <MapView
        onMapReady={() => {}}
        provider={PROVIDER_GOOGLE}
        style={{...StyleSheet.absoluteFillObject}}
        region={initalRegion}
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
                >
                </Marker>
              );
            })
          : null}
      </MapView>
    </View>
  );
};

export default EWasteMap;
