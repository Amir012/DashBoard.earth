import React from 'react';
import { locationStyle } from '../styles';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

interface Props {
    placeholder: string;
    onPress: any;
    textInputProps: any
}

const CustomOnboardingLocation: React.FC<Props> = ({ placeholder, onPress, textInputProps }) => {
    return (
        <GooglePlacesAutocomplete
            styles={locationStyle}
            disableScroll={false}
            listViewDisplayed={true}
            enablePoweredByContainer={false}
            fetchDetails={true}
            placeholder={placeholder}
            onPress={onPress}
            textInputProps={textInputProps}
            onFail={(error) => console.log('error : ', error)}
            query={{
                key: 'AIzaSyDSqH7i8R4t4ZRMK21XvyAS5e7TShO7Axc',
                language: 'en',
                types: '(cities)',
            }}
        />
    )
}
export default CustomOnboardingLocation