import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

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

const _icons = [
  homeIcon,
  searchIcon,
  favoriteIcon,
  cartIcon,
  accountIcon,
  notificationIcon,
  starIcon,
  priceIcon,
  deliveryIcon,
  chevronRightIcon,
];

/// Draws the cells of sheet.json at fixed places.
class SheetApp extends StatefulWidget {
  const SheetApp({super.key});

  @override
  State<SheetApp> createState() => _SheetAppState();
}

class _SheetAppState extends State<SheetApp> {
  final Future<String> _file = rootBundle.loadString('lib/generated/sheet.json');

  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    home: FutureBuilder(
      future: _file,
      builder: (context, file) => file.hasData ? _Sheet(jsonDecode(file.data!)) : const SizedBox(),
    ),
  );
}

class _Sheet extends StatelessWidget {
  const _Sheet(this.sheet);

  final Map<String, dynamic> sheet;

  double _number(String key) => (sheet[key] as num).toDouble();

  Color _color(String key) {
    final hex = (sheet[key] as String).substring(1);
    return Color(0xFF000000 | int.parse(hex, radix: 16));
  }

  @override
  Widget build(BuildContext context) {
    final cell = _number('cell');
    final columns = sheet['columns'] as int;
    final cells = (sheet['cells'] as List).cast<Map<String, dynamic>>();
    return ColoredBox(
      color: _color('background'),
      child: Stack(
        children: [
          for (final (i, entry) in cells.indexed)
            Positioned(
              left: i % columns * cell,
              top: _number('top') + i ~/ columns * cell,
              width: cell,
              height: cell,
              child: Center(child: _icon(entry)),
            ),
        ],
      ),
    );
  }

  Widget _icon(Map<String, dynamic> cell) {
    final data = _icons.firstWhere((icon) => icon.name == cell['name']);
    final state = cell['state'] as String;
    if (cell['weight'] case final int weight) {
      final style = TextStyle(
        fontSize: _number('fontSize'),
        fontWeight: FontWeight.values.firstWhere((known) => known.value == weight),
        color: _color('ink'),
      );
      return TerziconIcon.text(data, style: style);
    }
    return Directionality(
      textDirection: cell['rtl'] == true ? TextDirection.rtl : TextDirection.ltr,
      child: TerziconIcon(
        data,
        size: (cell['size'] as num).toDouble(),
        color: _color('ink'),
        selected: state.contains('selected'),
        badge: state.contains('badge'),
        half: state == 'half',
      ),
    );
  }
}
