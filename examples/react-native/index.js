import { AppRegistry } from 'react-native';
import { name } from './app.json';
import { Sheet } from './Sheet';
import { Shop } from './Shop';

/** Change this to see the icons that examples/native/compare.js checks. */
const SHOW_SHEET = false;

AppRegistry.registerComponent(name, () => (SHOW_SHEET ? Sheet : Shop));
