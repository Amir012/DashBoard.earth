import { useEffect, useState } from 'react';
import { useWindowDimensions } from 'react-native';

const useScreenHeight = () => {
  const [isScreenHeightLessThan700, setIsScreenHeightLessThan700] = useState(false);
  const { height: screenHeight } = useWindowDimensions();

  useEffect(() => {
    setIsScreenHeightLessThan700(screenHeight < 700);
  }, [screenHeight]);

  return isScreenHeightLessThan700;
};

export default useScreenHeight;
