import React from 'react';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { locationStyle } from '../styles';

const CustomLocationInput = ({ onPress, placeholder }) => {
  return (
    <GooglePlacesAutocomplete
      styles={locationStyle}
      disableScroll={false}
      listViewDisplayed={true}
      enablePoweredByContainer={false}
      fetchDetails={true}
      placeholder={placeholder}
      onPress={onPress}
      textInputProps={{
        clearButtonMode: false,
        autoFocus: true,
      }}
      onFail={(error) => console.log('error : ', error)}
      query={{
        key: 'AIzaSyDSqH7i8R4t4ZRMK21XvyAS5e7TShO7Axc',
        language: 'en',
        types:
          'address' ||
          'geocode' ||
          'establishment' ||
          '(cities)' ||
          '(regions)',
      }}
    />
  );
};
export default CustomLocationInput;
