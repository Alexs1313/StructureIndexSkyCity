import { createStackNavigator } from '@react-navigation/stack';

// my locals

import IndexRegistration from '../SkyCityScreens/IndexRegistration';
import SkyCityOnboard from '../SkyCityScreens/SkyCityOnboard';
import StructureHome from '../SkyCityScreens/StructureHome';
import WelcomeLoader from '../SkyCityScreens/WelcomeLoader';
import SkyCityQuiz from '../SkyCityScreens/SkyCityQuiz';
import AboutSkyCityScreen from '../SkyCityScreens/AboutSkyCityScreen';
import CityLocations from '../SkyCityScreens/CityLocations';
import CityLocationsDetails from '../SkyCityScreens/CityLocationsDetails';
import FavoriteSkyPlaces from '../SkyCityScreens/FavoriteSkyPlaces';
import StructureMapScreen from '../SkyCityScreens/StructureMapScreen';
import SkyProfileScreen from '../SkyCityScreens/SkyProfileScreen';

const Stack = createStackNavigator();

// stack screens

const SkyCityStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="WelcomeLoader" component={WelcomeLoader} />
      <Stack.Screen name="SkyCityOnboard" component={SkyCityOnboard} />
      <Stack.Screen name="IndexRegistration" component={IndexRegistration} />
      <Stack.Screen name="StructureHome" component={StructureHome} />
      <Stack.Screen name="SkyCityQuiz" component={SkyCityQuiz} />
      <Stack.Screen name="AboutSkyCityScreen" component={AboutSkyCityScreen} />
      <Stack.Screen name="CityLocations" component={CityLocations} />
      <Stack.Screen
        name="CityLocationsDetails"
        component={CityLocationsDetails}
      />
      <Stack.Screen name="FavoriteSkyPlaces" component={FavoriteSkyPlaces} />
      <Stack.Screen name="StructureMapScreen" component={StructureMapScreen} />
      <Stack.Screen name="SkyProfileScreen" component={SkyProfileScreen} />
    </Stack.Navigator>
  );
};

export default SkyCityStack;
