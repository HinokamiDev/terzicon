import 'package:flutter/material.dart';

import 'generated/account.dart';
import 'generated/cart.dart';
import 'generated/chevron_right.dart';
import 'generated/delivery.dart';
import 'generated/favorite.dart';
import 'generated/home.dart';
import 'generated/notification.dart';
import 'generated/price.dart';
import 'generated/search.dart';
import 'generated/star.dart';
import 'generated/terzicon.dart';

/// The tint fills the body of an icon. It was measured on a light page, so a dark one has its own.
const _darkTint = Color(0xFF3A3F49);

/// A small shop: a tab bar, a badge on the cart, icons next to text.
class ShopApp extends StatelessWidget {
  const ShopApp({
    super.key,
    this.themeMode = ThemeMode.system,
    this.direction = TextDirection.ltr,
    this.fontFamily,
  });

  final ThemeMode themeMode;
  final TextDirection direction;
  final String? fontFamily;

  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    theme: ThemeData(fontFamily: fontFamily),
    darkTheme: ThemeData(brightness: Brightness.dark, fontFamily: fontFamily),
    themeMode: themeMode,
    builder: (context, child) {
      final isDark = Theme.of(context).brightness == Brightness.dark;
      return TerziconColors(
        tint: isDark ? _darkTint : null,
        child: Directionality(textDirection: direction, child: child!),
      );
    },
    home: const ShopPage(),
  );
}

class ShopPage extends StatefulWidget {
  const ShopPage({super.key});

  @override
  State<ShopPage> createState() => _ShopPageState();
}

class _ShopPageState extends State<ShopPage> {
  int _tab = 0;
  bool _favorite = true;
  int _inCart = 2;

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      title: const Text('Shop'),
      actions: [
        IconButton(tooltip: 'Search', onPressed: () {}, icon: const TerziconIcon(searchIcon)),
        IconButton(
          tooltip: 'Notifications, new ones',
          onPressed: () {},
          icon: const TerziconIcon(notificationIcon, badge: true),
        ),
      ],
    ),
    body: ListView(
      padding: const EdgeInsets.all(24),
      children: [
        Row(
          children: [
            Expanded(child: Text('Canvas bag', style: Theme.of(context).textTheme.headlineMedium)),
            IconButton(
              tooltip: 'Favorite',
              onPressed: () => setState(() => _favorite = !_favorite),
              icon: TerziconIcon(favoriteIcon, selected: _favorite),
            ),
          ],
        ),
        const SizedBox(height: 12),
        const _Line(icon: deliveryIcon, text: 'Free delivery'),
        const SizedBox(height: 8),
        const _Line(icon: priceIcon, text: 'Today only', weight: FontWeight.w700),
        const SizedBox(height: 8),
        const Text.rich(
          TextSpan(
            children: [
              TextSpan(text: 'Rated 4.5 '),
              WidgetSpan(
                alignment: PlaceholderAlignment.baseline,
                baseline: TextBaseline.alphabetic,
                child: TerziconIcon.text(starIcon, half: true, semanticLabel: 'stars'),
              ),
              TextSpan(text: ' by 120 people'),
            ],
          ),
        ),
        const SizedBox(height: 24),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            for (final size in [24.0, 20.0, 16.0]) ...[
              TerziconIcon(cartIcon, size: size),
              TerziconIcon(cartIcon, size: size, badge: true),
              TerziconIcon(cartIcon, size: size, selected: true, badge: true),
            ],
          ],
        ),
        const SizedBox(height: 24),
        FilledButton(
          style: FilledButton.styleFrom(
            minimumSize: const Size.fromHeight(52),
            backgroundColor: const Color(0xFF1B1D21),
            foregroundColor: Colors.white,
          ),
          onPressed: () => setState(() => _inCart++),
          child: const TerziconColors(
            tint: _darkTint,
            child: _Line(icon: cartIcon, text: 'Add to cart'),
          ),
        ),
        ListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('All bags'),
          trailing: const TerziconIcon(chevronRightIcon, size: 20),
          onTap: () {},
        ),
      ],
    ),
    bottomNavigationBar: NavigationBar(
      selectedIndex: _tab,
      onDestinationSelected: (tab) => setState(() => _tab = tab),
      destinations: [
        for (final (icon, label, badge) in [
          (homeIcon, 'Home', false),
          (favoriteIcon, 'Favorites', false),
          (cartIcon, 'Cart', _inCart > 0),
          (accountIcon, 'Account', false),
        ])
          NavigationDestination(
            icon: TerziconIcon(icon, badge: badge),
            selectedIcon: TerziconIcon(icon, badge: badge, selected: true),
            tooltip: badge ? '$label, $_inCart items' : label,
            label: label,
          ),
      ],
    ),
  );
}

/// An icon and a text on the same baseline.
class _Line extends StatelessWidget {
  const _Line({required this.icon, required this.text, this.weight});

  final TerziconData icon;
  final String text;
  final FontWeight? weight;

  @override
  Widget build(BuildContext context) => DefaultTextStyle.merge(
    style: TextStyle(fontSize: 18, fontWeight: weight),
    child: Row(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.baseline,
      textBaseline: TextBaseline.alphabetic,
      children: [TerziconIcon.text(icon), const SizedBox(width: 6), Text(text)],
    ),
  );
}
