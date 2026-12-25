package dev.terzicon.shop;

import android.app.Activity;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.os.Bundle;
import android.view.ContextThemeWrapper;
import android.view.View;
import android.view.WindowInsets;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import terzicon.TerziconSpan;

/** Draws the cells of sheet.json at fixed places. */
public class SheetActivity extends Activity {
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        try (InputStream file = getAssets().open("sheet.json")) {
            byte[] bytes = new byte[file.available()];
            file.read(bytes);
            setContentView(new Sheet(new JSONObject(new String(bytes, StandardCharsets.UTF_8))));
        } catch (IOException | JSONException error) {
            throw new IllegalStateException(error);
        }
        getWindow().setDecorFitsSystemWindows(false);
        getWindow().getInsetsController().hide(WindowInsets.Type.systemBars());
    }

    private final class Sheet extends View {
        private final JSONObject sheet;
        private final ContextThemeWrapper themed;

        Sheet(JSONObject sheet) throws JSONException {
            super(SheetActivity.this);
            this.sheet = sheet;
            // The color of the text is the ink of the brand; compare.js draws with it, too.
            themed = new ContextThemeWrapper(SheetActivity.this, R.style.SheetInk);
            setBackgroundColor(Color.parseColor(sheet.getString("background")));
        }

        @Override
        protected void onDraw(Canvas canvas) {
            try {
                float unit = getResources().getDisplayMetrics().density;
                float cell = (float) sheet.getDouble("cell") * unit;
                JSONArray cells = sheet.getJSONArray("cells");
                for (int i = 0; i < cells.length(); i++) {
                    int columns = sheet.getInt("columns");
                    canvas.save();
                    canvas.translate(
                            (i % columns + 0.5f) * cell,
                            (float) sheet.getDouble("top") * unit + (i / columns + 0.5f) * cell);
                    drawCell(canvas, cells.getJSONObject(i), unit);
                    canvas.restore();
                }
            } catch (JSONException error) {
                throw new IllegalStateException(error);
            }
        }

        private void drawCell(Canvas canvas, JSONObject cell, float unit) throws JSONException {
            String state = cell.getString("state");
            String name = "terzicon_" + cell.getString("name").replace('-', '_')
                    + (state.equals("default") ? "" : "_" + state.replace('-', '_'));
            if (cell.has("weight")) {
                Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
                float fontSize = (float) sheet.getDouble("fontSize") * unit;
                paint.setTextSize(fontSize);
                paint.setTypeface(Typeface.create(Typeface.DEFAULT, cell.getInt("weight"), false));
                float side = (float) sheet.getDouble("em") * fontSize;
                float middle = (float) sheet.getDouble("align") * fontSize + side / 2;
                TerziconSpan span = new TerziconSpan(themed, find(name + "_text"), false);
                span.draw(canvas, "", 0, 0, -side / 2, 0, Math.round(middle), 0, paint);
                return;
            }
            int size = cell.getInt("size");
            Drawable icon = themed.getDrawable(find(name + (size == 24 ? "" : "_" + size)));
            icon.setLayoutDirection(cell.optBoolean("rtl") ? LAYOUT_DIRECTION_RTL : LAYOUT_DIRECTION_LTR);
            int half = Math.round(size * unit / 2);
            icon.setBounds(-half, -half, half, half);
            icon.draw(canvas);
        }

        private int find(String name) {
            return getResources().getIdentifier(name, "drawable", getPackageName());
        }
    }
}
