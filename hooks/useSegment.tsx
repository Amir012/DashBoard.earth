import { Ionicons } from '@expo/vector-icons';
import CIO from 'react-native-customerio';
// const cio = new CIO(siteId, apiKey, [defaults]);

const cio = new CIO('01e91161697458b438a4', 'c1848adad406f59e911b');

const track=(name,data)=> cio.track('Usman',{name,data})
const identifydata=(email,data)=> cio.identify('1',{email,data})
const trackWithProperties=(email,data)=> cio.identify('1',{email,data})

const useSegment = () => ({ Segment:{track,identifyWithTraits:identifydata, identify:identifydata ,trackWithProperties:trackWithProperties}});

export { useSegment };
