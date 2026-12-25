// Draws the pages without a device and saves them in build/pictures:
//   flutter test --update-goldens
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shop/sheet.dart';
import 'package:shop/shop.dart';

ShopApp _shop({bool dark = false, TextDirection direction = TextDirection.ltr}) => ShopApp(
  themeMode: dark ? ThemeMode.dark : ThemeMode.light,
  direction: direction,
  fontFamily: 'Roboto',
);

Future<void> _draw(WidgetTester tester, String name, Widget page) async {
  tester.view.physicalSize = const Size(402, 874) * 3;
  tester.view.devicePixelRatio = 3;
  addTearDown(tester.view.reset);
  await tester.runAsync(() async {
    await tester.pumpWidget(page);
    await Future<void>.delayed(const Duration(milliseconds: 200));
  });
  await tester.pumpAndSettle();
  await expectLater(find.byType(MaterialApp), matchesGoldenFile('../build/pictures/$name.png'));
}

void main() {
  // Tests have a font of black boxes. Flutter brings Roboto along.
  setUpAll(() async {
    final flutter = Platform.environment['FLUTTER_ROOT'];
    final roboto = FontLoader('Roboto');
    for (final weight in ['Regular', 'Medium', 'Bold']) {
      final file = File('$flutter/bin/cache/artifacts/material_fonts/Roboto-$weight.ttf');
      roboto.addFont(Future.value(ByteData.sublistView(file.readAsBytesSync())));
    }
    await roboto.load();
  });

  testWidgets('sheet', (tester) => _draw(tester, 'sheet', const SheetApp()));
  testWidgets('shop', (tester) => _draw(tester, 'shop', _shop()));
  testWidgets('shop, dark and right to left', (tester) {
    return _draw(tester, 'shop-dark-rtl', _shop(dark: true, direction: TextDirection.rtl));
  });

  testWidgets('screen readers hear the label, and nothing for decoration', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(_shop());
    expect(find.bySemanticsLabel(RegExp('stars')), findsOneWidget);
    expect(find.byTooltip('Favorite'), findsOneWidget);
    semantics.dispose();
  });
}
