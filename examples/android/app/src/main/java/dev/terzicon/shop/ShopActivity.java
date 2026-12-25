package dev.terzicon.shop;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import terzicon.TerziconSpan;

/** A small shop: a tab bar, a badge on the cart, icons next to text. */
public class ShopActivity extends Activity {
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        setContentView(R.layout.shop);

        write(R.id.delivery, "Free delivery", R.drawable.terzicon_delivery_text);
        write(R.id.price, "Today only", R.drawable.terzicon_price_text);
        write(R.id.add, "Add to cart", R.drawable.terzicon_cart_text);

        // The drawables follow the state of their view.
        View favorite = findViewById(R.id.favorite);
        favorite.setSelected(true);
        favorite.setOnClickListener(view -> view.setSelected(!view.isSelected()));

        ViewGroup tabs = findViewById(R.id.tabs);
        tabs.getChildAt(0).setSelected(true);
        for (int i = 0; i < tabs.getChildCount(); i++) {
            tabs.getChildAt(i).setOnClickListener(chosen -> {
                for (int j = 0; j < tabs.getChildCount(); j++) {
                    tabs.getChildAt(j).setSelected(tabs.getChildAt(j) == chosen);
                }
            });
        }
    }

    /** The context of the view knows its theme, so the icon on the dark button turns white. */
    private void write(int id, String text, int icon) {
        TextView view = findViewById(id);
        view.setText(TerziconSpan.before(text, view.getContext(), icon));
    }
}
