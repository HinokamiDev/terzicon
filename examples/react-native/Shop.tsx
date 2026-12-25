import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { Account } from './icons/Account';
import { Cart } from './icons/Cart';
import { ChevronRight } from './icons/ChevronRight';
import { Delivery } from './icons/Delivery';
import { Favorite } from './icons/Favorite';
import { Home } from './icons/Home';
import { Notification } from './icons/Notification';
import { Price } from './icons/Price';
import { TerziconColors } from './icons/runtime';

const TABS = [
  { name: 'Home', Icon: Home },
  { name: 'Favorites', Icon: Favorite },
  { name: 'Cart', Icon: Cart },
  { name: 'Account', Icon: Account },
];

/** The tint fills the body of an icon. It was measured on a light page, so a dark one has its own. */
const DARK = { color: '#FFFFFF', tint: '#3A3F49' };
const LIGHT = { color: '#14161A' };

function Button({ label, onPress, children }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={styles.button}
    >
      {children}
    </Pressable>
  );
}
type ButtonProps = { label: string; onPress?: () => void; children: ReactNode };

/** A small shop: a tab bar, a badge on the cart, icons next to text. */
export function Shop() {
  const isDark = useColorScheme() === 'dark';
  const colors = isDark ? DARK : LIGHT;
  const [tab, setTab] = useState('Home');
  const [isFavorite, setFavorite] = useState(true);
  const [inCart, setInCart] = useState(2);
  const text = { color: colors.color };

  return (
    <TerziconColors {...colors}>
      <View style={[styles.page, { backgroundColor: isDark ? '#14161A' : '#FFFFFF' }]}>
        <View style={styles.row}>
          <Text style={[styles.title, styles.grow, text]}>Canvas bag</Text>
          <Button label="Favorite" onPress={() => setFavorite(!isFavorite)}>
            <Favorite selected={isFavorite} />
          </Button>
          <Button label="Notifications, new ones">
            <Notification badge />
          </Button>
        </View>
        <View style={styles.row}>
          <Delivery fontSize={18} />
          <Text style={[styles.text, text]}>Free delivery</Text>
        </View>
        <View style={styles.row}>
          <Price fontSize={18} weight="700" />
          <Text style={[styles.text, styles.bold, text]}>Today only</Text>
        </View>
        <View style={[styles.row, styles.samples]}>
          {[24, 20, 16].flatMap((size) => [
            <Cart key={size} size={size} />,
            <Cart key={`${size} badge`} size={size} badge />,
            <Cart key={`${size} selected`} size={size} selected badge />,
          ])}
        </View>
        <TerziconColors {...DARK}>
          <Pressable
            accessibilityRole="button"
            onPress={() => setInCart(inCart + 1)}
            style={[styles.row, styles.add]}
          >
            <Cart fontSize={18} weight="700" />
            <Text style={[styles.text, styles.bold, { color: DARK.color }]}>Add to cart</Text>
          </Pressable>
        </TerziconColors>
        <View style={styles.row}>
          <Text style={[styles.text, styles.grow, text]}>All bags</Text>
          <ChevronRight size={20} />
        </View>
        <View style={styles.grow} />
        <View accessibilityRole="tablist" style={styles.row}>
          {TABS.map(({ name, Icon }) => (
            <Pressable
              key={name}
              accessibilityRole="tab"
              accessibilityState={{ selected: tab === name }}
              accessibilityLabel={name === 'Cart' ? `Cart, ${inCart} items` : name}
              onPress={() => setTab(name)}
              style={styles.tab}
            >
              <Icon selected={tab === name} badge={name === 'Cart' && inCart > 0} />
              <Text style={[styles.small, text]}>{name}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </TerziconColors>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, paddingHorizontal: 24, paddingTop: 72, paddingBottom: 32 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 14 },
  samples: { justifyContent: 'space-between', marginVertical: 12 },
  add: { height: 52, justifyContent: 'center', borderRadius: 12, backgroundColor: '#1B1D21' },
  grow: { flex: 1 },
  title: { fontSize: 28, fontWeight: '700' },
  text: { fontSize: 18 },
  bold: { fontWeight: '700' },
  small: { fontSize: 12 },
  button: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  tab: { flex: 1, height: 52, alignItems: 'center', gap: 4 },
});
