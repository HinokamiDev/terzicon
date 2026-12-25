import SwiftUI

@main
struct ShopApp: App {
    var body: some Scene {
        WindowGroup {
            // `-sheet` shows the icons that examples/native/compare.js checks.
            if CommandLine.arguments.contains("-sheet") {
                SheetView()
            } else {
                ShopView()
            }
        }
    }
}
