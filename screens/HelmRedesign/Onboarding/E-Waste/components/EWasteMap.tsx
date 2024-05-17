import Colors from "constants/Colors";
import { useCallback, useMemo, useRef, useState } from "react";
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
import MapView, { Marker, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from "react-native-maps";
import MapPin from "../../../../../assets/svg/MapPin.svg";
import MapPinSelect from '../../../../../assets/svg/MapPinLine.svg'
import CustomHeader from "../../Components/HeaderComponent";
import CloseIcon from "../../../../../assets/svg/Close.svg";
import MaplocationIcon from '../../../../../assets/svg/MaplocationIcon.svg';
import SelectedLocation from "../../../../../assets/svg/SelectedLocation.svg"
import BottomSheet, {
  BottomSheetScrollView,
  BottomSheetBackdrop,
} from "@gorhom/bottom-sheet";
import useScreenHeight from "components/UserscreenHeight";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Typography from "constants/Typography";
import {markers} from '../components/MarkerData';
interface MarkerInterface {
  latitude: number;
  longitude: number;
  title?: string;
  description?: string;
  address?: string;
  id?: string;
}

export interface MapRegion {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}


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
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [buttomSheetIndex, setButtomSheetIndex] = useState(-1);
  const isScreenHeightLessThan700 = useScreenHeight();
  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={1}
        appearsOnIndex={2}
      />
    ),
    []
  );
  const snapPoints = useMemo(() => {
    return ["35%", "40%", "50%"];
  }, [isScreenHeightLessThan700]);
  const openButtomSheet = useCallback(() => {
    setButtomSheetIndex(2);
    bottomSheetRef.current?.expand();
  }, []);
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
    const url =
      Platform.select({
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
  const handleBottomSheetClose = useCallback(() => {
    setSelectedMarker(null);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <CustomHeader
        CloseIcon={CloseIcon}
        HeadingText="Nearby Dropoffs"
        onBackPress={() => {}}
      />
      <View style={{ flex: 1 }}>
        <MapView
          onMapReady={() => {}}
          onPress={() => {}}
          provider={PROVIDER_DEFAULT}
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
                    pinColor={
                      selectedMarker?.id === marker.id
                        ? "#0000000"
                        : Colors.grey
                    }
                    onPress={(event) => {
                      onMarkerPress(marker);
                      openButtomSheet();
                    }}
                    
                  >
                    {selectedMarker?.id === marker?.id ? ( <SelectedLocation/>) : ( <MaplocationIcon/>)}
                  </Marker>
                );
              })
            : null}
        </MapView>
      </View>
      <View style={styles.BottomTextContainer}>
        <Text
          style={styles.BottomText}
        >
          LA County e-waste sites
        </Text>
      </View>
      {selectedMarker && (
        <GestureHandlerRootView
          style={styles.gestureView}
        >
          <BottomSheet
            index={buttomSheetIndex}
            ref={bottomSheetRef}
            snapPoints={snapPoints}
            enablePanDownToClose={true}
            enableOverDrag={false}
            handleIndicatorStyle={styles.Indicator}
            onClose={handleBottomSheetClose}
            backdropComponent={renderBackdrop}
          >
            <BottomSheetScrollView
              bounces={false}
              showsVerticalScrollIndicator={false}
              style={styles.BottomSheetScrollView}
            >
              {markers && markers.length > 0
                ? markers.map((marker: MarkerInterface) => {
                  return (
                    <Pressable
                    key={marker.id}
                      style={styles.BottomSheetContainer}
                      onPress={() =>
                        openGoogleMaps(selectedMarker.address || "")
                      }
                    >
                      <View style={styles.subContainer}>
                    {selectedMarker?.id===marker?.id ?<MapPinSelect/>:<MapPin />}
                    <View style={{ width:"80%",paddingLeft:8}}>
                          <Text style={styles.locationName}>{marker?.title}</Text>
                          <Text style={styles.Date}>{marker?.hours}</Text>
                        </View>
                      </View>
                      <View style={styles.mins}>
                        <Text style={styles.locationName} numberOfLines={1}>4 mi</Text>
                      </View>
                    </Pressable>
                  );
                })
                : null}
            </BottomSheetScrollView>
          </BottomSheet>
        </GestureHandlerRootView>
      )}
    </View>
  );
};

export default EWasteMap;
const styles = StyleSheet.create({
  gestureView:{
    position: "absolute",
    height: "100%",
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  BottomSheetScrollView:{
    flex: 1,
    paddingHorizontal: 20,
  },
  BottomText:{
    fontFamily: "gilroy-semibold",
    fontSize: 16,
  },
  Indicator:{
    backgroundColor: Colors.cream,
    height: 7,
    width: 54,
    marginTop: 10,
  },
  BottomTextContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: 50,
  },
  BottomSheetContainer:{
    flex:1,
    paddingHorizontal: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical:20,
    borderBottomWidth:1,
    borderBottomColor:Colors.cream
  },
  subContainer:{ 
    flex:1,
    flexDirection: "row",
     alignItems: "center"
  },
  locationName:{
    ...Typography.gilroysemibold_16_line17,
    color:Colors.black,
  },
  Date:{
    paddingTop:5,
    ...Typography.gilorylight_14_line_12,
    color:Colors.black
  },
  mins:{
    backgroundColor: Colors.cream,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
  },

});
