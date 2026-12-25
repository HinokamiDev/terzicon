import SwiftUI

/// Draws the cells of sheet.json at fixed places.
struct SheetView: View {
    private struct Sheet: Decodable {
        struct Cell: Decodable {
            let name: String
            let state: String
            let size: CGFloat?
            let weight: Int?
            let rtl: Bool?
        }
        let cell, top, fontSize, em, align: CGFloat
        let columns: Int
        let ink, background: String
        let cells: [Cell]
    }

    private let sheet: Sheet = {
        let url = Bundle.main.url(forResource: "sheet", withExtension: "json")!
        return try! JSONDecoder().decode(Sheet.self, from: Data(contentsOf: url))
    }()

    var body: some View {
        ZStack(alignment: .topLeading) {
            color(sheet.background)
            ForEach(sheet.cells.indices, id: \.self) { index in
                icon(sheet.cells[index])
                    .frame(width: sheet.cell, height: sheet.cell)
                    .offset(
                        x: CGFloat(index % sheet.columns) * sheet.cell,
                        y: sheet.top + CGFloat(index / sheet.columns) * sheet.cell
                    )
            }
        }
        .foregroundStyle(color(sheet.ink))
        .ignoresSafeArea()
        .statusBarHidden()
    }

    @ViewBuilder
    private func icon(_ cell: Sheet.Cell) -> some View {
        let direction = cell.rtl == true ? LayoutDirection.rightToLeft : .leftToRight
        if let size = cell.size {
            TerziconIcon(
                cell.name,
                size: size,
                selected: cell.state.contains("selected"),
                badge: cell.state.contains("badge"),
                half: cell.state == "half"
            )
            .environment(\.layoutDirection, direction)
        } else {
            Image(cell.name)
                .symbolRenderingMode(.multicolor)
                .font(.system(size: sheet.fontSize, weight: weights[cell.weight!]!))
                .alignmentGuide(VerticalAlignment.center) {
                    $0[.firstTextBaseline] - sheet.fontSize * (sheet.align + sheet.em / 2)
                }
        }
    }

    private let weights: [Int: Font.Weight] = [
        300: .light, 400: .regular, 500: .medium, 600: .semibold, 700: .bold,
    ]

    private func color(_ hex: String) -> Color {
        let value = Int(hex.dropFirst(), radix: 16)!
        let part = { (shift: Int) in Double(value >> shift & 0xFF) / 255 }
        return Color(red: part(16), green: part(8), blue: part(0))
    }
}
