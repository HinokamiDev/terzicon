import 'package:flutter/material.dart';

import 'sheet.dart';
import 'shop.dart';

/// `flutter run --dart-define=SHEET=true` shows the icons that examples/native/compare.js checks.
void main() => runApp(const bool.fromEnvironment('SHEET') ? const SheetApp() : const ShopApp());
