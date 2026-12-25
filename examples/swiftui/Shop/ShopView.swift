import SwiftUI

/// A small shop: a tab bar, a badge on the cart, icons next to text.
struct ShopView: View {
    private enum Page: Hashable { case home, favorites, cart, account }

    @State private var page = Page.home
    @State private var isFavorite = true
    @State private var inCart = 2

    var body: some View {
        TabView(selection: $page) {
            product
                .tabItem { tab("Home", .home, .home) }
                .tag(Page.home)
            Text("Favorites")
                .tabItem { tab("Favorites", .favorite, .favorites) }
                .tag(Page.favorites)
            Text("Cart")
                .tabItem { tab("Cart", .cart, .cart) }
                .badge(inCart)
                .tag(Page.cart)
            Text("Account")
                .tabItem { tab("Account", .account, .account) }
                .tag(Page.account)
        }
        // The plain set has no color of its own, so there the app keeps the color of the system.
        .tint(UIColor(named: "terzicon-accent").map(Color.init))
    }

    /// iOS fills every icon of a tab bar. This keeps the outline for the tabs that are not selected.
    private func tab(_ title: LocalizedStringKey, _ icon: ImageResource, _ tag: Page) -> some View {
        Label(title, image: icon)
            .environment(\.symbolVariants, page == tag ? .fill : .none)
    }

    private var product: some View {
        NavigationStack {
            List {
                Section {
                    HStack {
                        Text("Canvas bag").font(.title2.bold())
                        Spacer()
                        Button {
                            isFavorite.toggle()
                        } label: {
                            TerziconIcon("favorite", selected: isFavorite, label: "Favorite")
                        }
                        .buttonStyle(.plain)
                    }
                    Label("Free delivery", image: .delivery)
                    Label("Today only", image: .price).fontWeight(.semibold)
                    Text("Rated 4.5 \(Image(.star)) by 120 people").font(.footnote)
                }
                Section("24, 20 and 16 points") {
                    HStack(spacing: 20) {
                        ForEach([24, 20, 16], id: \.self) { size in
                            TerziconIcon("cart", size: CGFloat(size))
                            TerziconIcon("cart", size: CGFloat(size), badge: true)
                            TerziconIcon("cart", size: CGFloat(size), selected: true, badge: true)
                        }
                    }
                }
                Section {
                    Button {
                        inCart += 1
                    } label: {
                        HStack {
                            Image(.cart)
                            Text("Add to cart")
                        }
                        .font(.headline)
                        .foregroundStyle(Color(.systemBackground))
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 6)
                    }
                    .buttonStyle(.borderedProminent)
                    HStack {
                        Text("All bags")
                        Spacer()
                        Image(.chevronRight).accessibilityHidden(true)
                    }
                }
            }
            .navigationTitle("Shop")
            .toolbar {
                Button("Search", image: .search) {}
                Button("Notifications", image: .notificationBadge) {}
            }
        }
    }
}
