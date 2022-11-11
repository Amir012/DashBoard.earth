import { Ionicons } from '@expo/vector-icons';
import CIO from 'react-native-customerio';
// const cio = new CIO(siteId, apiKey, [defaults]);

const cio = new CIO('01e91161697458b438a4', 'c1848adad406f59e911b');

const track=(name,data)=> cio.track('1',{name,data})
const useSegment = () => ({ Segment:{track,identifyWithTraits:track, identify:track ,trackWithProperties:track}});

export { useSegment };
