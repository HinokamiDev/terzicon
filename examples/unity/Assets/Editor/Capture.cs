using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.UIElements;

/// <summary>
/// Plays the example without a window and saves what it shows:
///   Unity -batchmode -projectPath examples/unity -executeMethod Capture.Run
/// </summary>
[InitializeOnLoad]
public static class Capture
{
    private const int Scale = 3;
    private static readonly string[] Pages = { "sheet", "svg", "shop", "shop-dark" };
    private static RenderTexture target;
    private static UIDocument document;
    private static int frame;

    static Capture()
    {
        // Entering play mode can load all scripts again.
        if (SessionState.GetBool("capture", false)) Listen();
    }

    private static void Listen()
    {
        EditorApplication.update -= Step;
        EditorApplication.update += Step;
    }

    public static void Run()
    {
        SessionState.SetBool("capture", true);
        Listen();
        EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects);
        EditorApplication.EnterPlaymode();
    }

    private static void Step()
    {
        if (!Application.isPlaying) return;
        const int wait = 30;
        var page = frame / wait;
        if (page == Pages.Length)
        {
            EditorApplication.update -= Step;
            EditorApplication.Exit(0);
            return;
        }
        if (frame % wait == 0) Show(Pages[page]);
        if (frame % wait == wait - 1) Save(Pages[page]);
        frame++;
        EditorApplication.QueuePlayerLoopUpdate();
    }

    private static void Show(string page)
    {
        if (document == null)
        {
            target = new RenderTexture(402 * Scale, 874 * Scale, 24, RenderTextureFormat.ARGB32);
            var settings = ScriptableObject.CreateInstance<PanelSettings>();
            settings.themeStyleSheet = Resources.Load<ThemeStyleSheet>("Theme");
            settings.scaleMode = PanelScaleMode.ConstantPixelSize;
            settings.scale = Scale;
            settings.targetTexture = target;
            settings.clearColor = true;
            document = new GameObject("UI").AddComponent<UIDocument>();
            document.panelSettings = settings;
        }
        document.rootVisualElement.Clear();
        document.rootVisualElement.Add(page switch
        {
            "sheet" => new Sheet(svg: false),
            "svg" => new Sheet(svg: true),
            _ => new Shop(dark: page == "shop-dark"),
        });
    }

    private static void Save(string page)
    {
        RenderTexture.active = target;
        var picture = new Texture2D(target.width, target.height, TextureFormat.RGBA32, false);
        picture.ReadPixels(new Rect(0, 0, target.width, target.height), 0, 0);
        Directory.CreateDirectory("shots");
        File.WriteAllBytes($"shots/{page}.png", picture.EncodeToPNG());
    }
}
