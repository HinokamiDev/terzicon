using System;
using Terzicon;
using UnityEngine;
using UnityEngine.UIElements;

/// <summary>Draws the cells of sheet.json at fixed places, for examples/native/compare.js.</summary>
public class Sheet : VisualElement
{
    [Serializable]
    private class Cell
    {
        public string name, state;
        public int size, weight;
        public bool rtl;
    }

    [Serializable]
    private class Colors
    {
        public string i;
    }

    [Serializable]
    private class Data
    {
        public float cell, top, fontSize, em;
        public int columns;
        public string ink, background;
        public Colors colors;
        public Cell[] cells;
    }

    /// <param name="svg">shows the imported SVG files instead of the element</param>
    public Sheet(bool svg)
    {
        var data = JsonUtility.FromJson<Data>(Resources.Load<TextAsset>("sheet").text);
        style.flexGrow = 1;
        style.color = Parse(data.ink);
        style.fontSize = data.fontSize;
        style.backgroundColor = Parse(data.background);
        for (var i = 0; i < data.cells.Length; i++)
        {
            var cell = data.cells[i];
            var side = cell.size > 0 ? cell.size : data.em * data.fontSize;
            var icon = svg ? Svg(cell, side, data) : Element(cell, data);
            icon.style.position = Position.Absolute;
            icon.style.left = (i % data.columns + 0.5f) * data.cell - side / 2;
            icon.style.top = data.top + (i / data.columns + 0.5f) * data.cell - side / 2;
            Add(icon);
        }
    }

    private static VisualElement Element(Cell cell, Data data)
    {
        return new TerziconIcon(cell.name, cell.size)
        {
            weight = cell.weight,
            selected = cell.state.Contains("selected"),
            badge = cell.state.Contains("badge"),
            half = cell.state == "half",
            rightToLeft = cell.rtl,
        };
    }

    private static VisualElement Svg(Cell cell, float side, Data data)
    {
        var folder = cell.size > 0 ? cell.size.ToString() : "text-" + cell.weight;
        var file = cell.name + (cell.state == "default" ? "" : "-" + cell.state)
            + (cell.size == 0 || cell.size == 24 ? "" : "-" + cell.size);
        var image = Resources.Load<VectorImage>($"Svg/{folder}/{file}");
        if (image == null) Debug.LogError($"Missing: {folder}/{file}");
        var icon = new VisualElement();
        icon.style.width = icon.style.height = side;
        icon.style.backgroundImage = Background.FromVectorImage(image);
        // The SVG files of the plain set are white, so that a tint can give them any color.
        if (data.colors.i == "currentColor") icon.style.unityBackgroundImageTintColor = Parse(data.ink);
        if (cell.rtl) icon.style.scale = new Vector2(-1, 1);
        return icon;
    }

    private static Color Parse(string hex)
    {
        ColorUtility.TryParseHtmlString(hex, out var color);
        return color;
    }
}
