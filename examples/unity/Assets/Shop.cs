using Terzicon;
using UnityEngine;
using UnityEngine.UIElements;

/// <summary>A small shop: a tab bar, a badge on the cart, icons next to text. The page is Shop.uxml.</summary>
public class Shop : VisualElement
{
    public Shop(bool dark)
    {
        style.flexGrow = 1;
        Resources.Load<VisualTreeAsset>("Shop").CloneTree(this);
        this.Q("shop").EnableInClassList("dark", dark);

        var favorite = this.Q<Button>("favorite");
        var heart = favorite.Q<TerziconIcon>();
        favorite.clicked += () => heart.selected = !heart.selected;

        var tabs = this.Query<Button>(className: "tab").ToList();
        foreach (var tab in tabs)
            tab.clicked += () =>
            {
                foreach (var other in tabs) other.Q<TerziconIcon>().selected = other == tab;
            };
    }
}
