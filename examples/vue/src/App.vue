<script setup lang="ts">
import { ref } from 'vue';
import {
  Account,
  Cart,
  Categories,
  Close,
  Favorite,
  Home,
  IconButton,
  Menu,
  Search,
  Star,
} from 'terzicon/vue';
import { Cart as TextCart, Delivery, Support } from 'terzicon/vue/text';

const tabs = [
  { key: 'home', title: 'Home', icon: Home },
  { key: 'categories', title: 'Categories', icon: Categories },
  { key: 'account', title: 'Account', icon: Account, badge: true },
];
const open = ref('home');
const saved = ref(false);
const items = ref(0);
const score = 3.5;
</script>

<template>
  <header>
    <IconButton :icon="Menu" />
    <strong>Shop</strong>
    <span class="promise"><Delivery /> Free delivery</span>
    <IconButton :icon="Search" />
    <a
      href="#cart"
      data-action="cart"
      :aria-label="items ? `My cart, ${items} item` : 'My cart, empty'"
    >
      <Cart :badge="items > 0" />
    </a>
  </header>
  <main>
    <div class="product">
      <h1>Linen shirt</h1>
      <IconButton
        :icon="Favorite"
        label="Save"
        :selected="saved"
        data-action="favorite"
        @click="saved = !saved"
      />
    </div>
    <div role="img" :aria-label="`${score} out of 5 stars`">
      <template v-for="n in 5" :key="n">
        <Star :size="16" :selected="score >= n" :half="score > n - 1 && score < n" />{{ ' ' }}
      </template>
    </div>
    <button class="buy" data-action="buy" @click="items++">
      <TextCart :weight="600" /> Add to cart
    </button>
    <a href="#support"><Support /> Write to us</a>
    <div class="note">
      Returns are free for 30 days.
      <IconButton :icon="Close" :size="20" />
    </div>
  </main>
  <nav>
    <button
      v-for="{ key, title, icon, badge } in tabs"
      :key="key"
      :data-action="key"
      :aria-current="open === key ? 'page' : undefined"
      @click="open = key"
    >
      <component :is="icon" :selected="open === key" :badge="badge" /> {{ title }}
    </button>
  </nav>
</template>
