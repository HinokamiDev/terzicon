<script lang="ts">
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
  } from 'terzicon/svelte';
  import { Cart as TextCart, Delivery, Support } from 'terzicon/svelte/text';

  const tabs = [
    { key: 'home', title: 'Home', Icon: Home },
    { key: 'categories', title: 'Categories', Icon: Categories },
    { key: 'account', title: 'Account', Icon: Account, badge: true },
  ];
  const score = 3.5;
  let open = $state('home');
  let saved = $state(false);
  let items = $state(0);
</script>

<header>
  <IconButton icon={Menu} />
  <strong>Shop</strong>
  <span class="promise"><Delivery /> Free delivery</span>
  <IconButton icon={Search} />
  <a
    href="#cart"
    data-action="cart"
    aria-label={items ? `My cart, ${items} item` : 'My cart, empty'}
  >
    <Cart badge={items > 0} />
  </a>
</header>
<main>
  <div class="product">
    <h1>Linen shirt</h1>
    <IconButton
      icon={Favorite}
      label="Save"
      selected={saved}
      data-action="favorite"
      onclick={() => (saved = !saved)}
    />
  </div>
  <div role="img" aria-label="{score} out of 5 stars">
    {#each [1, 2, 3, 4, 5] as n (n)}
      <Star size={16} selected={score >= n} half={score > n - 1 && score < n} />{' '}
    {/each}
  </div>
  <button class="buy" data-action="buy" onclick={() => items++}>
    <TextCart weight={600} /> Add to cart
  </button>
  <a href="#support"><Support /> Write to us</a>
  <div class="note">
    Returns are free for 30 days.
    <IconButton icon={Close} size={20} />
  </div>
</main>
<nav>
  {#each tabs as { key, title, Icon, badge } (key)}
    <button
      data-action={key}
      aria-current={open === key ? 'page' : undefined}
      onclick={() => (open = key)}
    >
      <Icon selected={open === key} {badge} />
      {title}
    </button>
  {/each}
</nav>
