import { View } from 'react-native';
import { Account } from './icons/Account';
import { Cart } from './icons/Cart';
import { ChevronRight } from './icons/ChevronRight';
import { Delivery } from './icons/Delivery';
import { Favorite } from './icons/Favorite';
import { Home } from './icons/Home';
import { Notification } from './icons/Notification';
import { Price } from './icons/Price';
import { Search } from './icons/Search';
import { Star } from './icons/Star';
import type { Icon } from './icons/runtime';
import sheet from './icons/sheet.json';

const ICONS: Record<string, Icon> = {
  account: Account,
  cart: Cart,
  'chevron-right': ChevronRight,
  delivery: Delivery,
  favorite: Favorite,
  home: Home,
  notification: Notification,
  price: Price,
  search: Search,
  star: Star,
};

interface Cell {
  name: string;
  state: string;
  size?: number;
  weight?: number;
  rtl?: boolean;
}

/** Draws the cells of sheet.json at fixed places. */
export function Sheet() {
  const { cell: side, columns, top, fontSize, ink, background } = sheet;
  return (
    <View style={{ flex: 1, backgroundColor: background }}>
      {(sheet.cells as Cell[]).map(({ name, state, size, weight, rtl }, i) => {
        const Icon = ICONS[name];
        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              left: (i % columns) * side,
              top: top + Math.floor(i / columns) * side,
              width: side,
              height: side,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon
              {...(weight ? { fontSize, weight } : { size })}
              color={ink}
              selected={state.includes('selected')}
              badge={state.includes('badge')}
              half={state === 'half'}
              rtl={rtl ?? false}
            />
          </View>
        );
      })}
    </View>
  );
}
