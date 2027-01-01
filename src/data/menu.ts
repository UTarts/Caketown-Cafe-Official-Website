export type MenuCategory =
  | 'cakes'
  | 'pastries'
  | 'desserts'
  | 'coffee'
  | 'shakes'
  | 'donuts'
  | 'bakery'
  | 'savouries'
  | 'cookies';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  image: string;
  price?: string;
}

export const categories: { id: MenuCategory; label: string }[] = [
  { id: 'cakes', label: 'Cakes' },
  { id: 'pastries', label: 'Pastries' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'shakes', label: 'Shakes' },
  { id: 'donuts', label: 'Donuts' },
  { id: 'bakery', label: 'Bakery Essentials' },
  { id: 'savouries', label: 'Savouries' },
  { id: 'cookies', label: 'Cookies & Dry Cakes' },
];

export const menuItems: MenuItem[] = [
  // --- CAKES (16) ---
  { id: 'c1', category: 'cakes', name: 'Black Forest', description: 'Classic chocolate sponge with fresh cream and cherries.', image: '/1.webp' },
  { id: 'c2', category: 'cakes', name: 'Red Velvet', description: 'Rich red velvet sponge with premium cream cheese frosting.', image: '/2.webp' },
  { id: 'c3', category: 'cakes', name: 'Pineapple Delight', description: 'Vanilla sponge layered with fresh cream and pineapple chunks.', image: '/3.webp' },
  { id: 'c4', category: 'cakes', name: 'Butterscotch Crunch', description: 'Caramelised nuts and butterscotch cream on a vanilla base.', image: '/4.webp' },
  { id: 'c5', category: 'cakes', name: 'Chocolate Truffle', description: 'Dense chocolate cake loaded with dark chocolate ganache.', image: '/5.webp' },
  { id: 'c6', category: 'cakes', name: 'White Forest', description: 'Vanilla sponge, white chocolate flakes, and sweet cherries.', image: '/6.webp' },
  { id: 'c7', category: 'cakes', name: 'Fresh Strawberry', description: 'Seasonal fresh strawberries folded into light whipped cream.', image: '/7.webp' },
  { id: 'c8', category: 'cakes', name: 'Blueberry Bliss', description: 'Wild blueberry compote layered in a soft vanilla sponge.', image: '/8.webp' },
  { id: 'c9', category: 'cakes', name: 'Mango Alphonso', description: 'Seasonal mango cream cake made with real Alphonso puree.', image: '/9.webp' },
  { id: 'c10', category: 'cakes', name: 'Choco Vanilla', description: 'The perfect marbled blend of dark chocolate and vanilla bean.', image: '/10.webp' },
  { id: 'c11', category: 'cakes', name: 'Coffee Walnut', description: 'Espresso-infused sponge with roasted walnuts and coffee cream.', image: '/11.webp' },
  { id: 'c12', category: 'cakes', name: 'Salted Caramel', description: 'Vanilla sponge layered with house-made salted caramel sauce.', image: '/12.webp' },
  { id: 'c13', category: 'cakes', name: 'Mixed Fresh Fruit', description: 'A light vanilla cake topped with a bounty of fresh seasonal fruits.', image: '/13.webp' },
  { id: 'c14', category: 'cakes', name: 'Hazelnut Praline', description: 'Rich chocolate sponge with crunchy hazelnut praline paste.', image: '/14.webp' },
  { id: 'c15', category: 'cakes', name: 'Classic Vanilla', description: 'Simple, elegant, and timeless Madagascar vanilla bean cake.', image: '/15.webp' },
  { id: 'c16', category: 'cakes', name: 'Rainbow Celebration', description: 'Six vibrant layers of vanilla sponge with buttercream.', image: '/16.webp' },

  // --- PASTRIES (8) ---
  { id: 'p1', category: 'pastries', name: 'Black Forest Pastry', description: 'A slice of our classic black forest cake.', image: '/Black Forest Pastry (1).webp' },
  { id: 'p2', category: 'pastries', name: 'Red Velvet Pastry', description: 'A slice of rich red velvet with cream cheese.', image: '/Honey Almond Pastry.webp' },
  { id: 'p3', category: 'pastries', name: 'Pineapple Pastry', description: 'Light, fruity, and refreshing pineapple slice.', image: '/Fresh Fruit Pastry.webp' },
  { id: 'p4', category: 'pastries', name: 'Chocolate Truffle Pastry', description: 'Decadent dark chocolate truffle in a personal slice.', image: '/Belgium Chocochip Pastry.webp' },
  { id: 'p5', category: 'pastries', name: 'Butterscotch Pastry', description: 'Crunchy butterscotch praline slice.', image: '/Biscoff Cheescake Pastry.webp' },
  { id: 'p6', category: 'pastries', name: 'Blueberry Pastry', description: 'Sweet blueberry cream layered pastry.', image: '/Blue Berry Pastry.webp' },
  { id: 'p7', category: 'pastries', name: 'Mango Pastry', description: 'Seasonal mango cream slice.', image: '/Fresh Fruit Pastry.webp' },
  { id: 'p8', category: 'pastries', name: 'Choco Mocha Pastry', description: 'Chocolate and coffee layered perfection.', image: '/Belgium Chocochip Pastry.webp' },

  // --- DESSERTS (4) ---
  { id: 'd1', category: 'desserts', name: 'Chocolate Mousse', description: 'Airy, rich Belgian chocolate mousse cup.', image: '/Choco Chip Pudding.webp' },
  { id: 'd2', category: 'desserts', name: 'Caramel Pudding', description: 'Silky smooth custard with a dark caramel glaze.', image: '/pudding.webp' },
  { id: 'd3', category: 'desserts', name: 'Sizzling Brownie', description: 'Warm walnut brownie served with vanilla ice cream.', image: '/Choco Chip Pudding.webp' },
  { id: 'd4', category: 'desserts', name: 'Tiramisu Cup', description: 'Coffee-soaked ladyfingers with mascarpone cheese.', image: '/pudding.webp' },

  // --- COFFEE (4) ---
  { id: 'cf1', category: 'coffee', name: 'Cappuccino', description: 'Perfectly extracted espresso with steamed milk and thick foam.', image: '/Cappuccino (1).webp' },
  { id: 'cf2', category: 'coffee', name: 'Cafe Latte', description: 'Smooth espresso topped with silky steamed milk.', image: '/Americano (1).webp' },
  { id: 'cf3', category: 'coffee', name: 'Espresso', description: 'A rich, bold, and concentrated shot of pure coffee.', image: '/Espresso.webp' },
  { id: 'cf4', category: 'coffee', name: 'Cafe Mocha', description: 'Espresso blended with rich chocolate and steamed milk.', image: '/Cappuccino (1).webp' },

  // --- SHAKES (8) ---
  { id: 's1', category: 'shakes', name: 'Oreo Crunch Shake', description: 'Thick vanilla shake blended with crushed Oreo cookies.', image: '/Oreo Shake.webp' },
  { id: 's2', category: 'shakes', name: 'Classic Chocolate', description: 'Rich chocolate ice cream blended with cold milk.', image: '/Chocolate Milkshake.webp' },
  { id: 's3', category: 'shakes', name: 'Strawberry Dream', description: 'Sweet strawberries blended into a thick, creamy shake.', image: '/StrawberryShake.webp' },
  { id: 's4', category: 'shakes', name: 'Vanilla Bean', description: 'Classic, smooth Madagascar vanilla shake.', image: '/Classic Vanilla Shake.webp' },
  { id: 's5', category: 'shakes', name: 'Mango Smoothie', description: 'Fresh mangoes blended into a refreshing thick shake.', image: '/Mango Shake.webp' },
  { id: 's6', category: 'shakes', name: 'KitKat Break', description: 'Chocolate shake loaded with crunchy KitKat pieces.', image: '/Kit Kat Shake.webp' },
  { id: 's7', category: 'shakes', name: 'Cold Coffee Frappe', description: 'Our signature blended ice coffee.', image: '/Cold Coffee (1).webp' },
  { id: 's8', category: 'shakes', name: 'Butterscotch Shake', description: 'Caramel and butterscotch blended into a sweet treat.', image: '/Caramel Toffee and Nut Praline Shake.webp' },

  // --- DONUTS (4) ---
  { id: 'dn1', category: 'donuts', name: 'Chocolate Glaze', description: 'Soft fluffy donut dipped in rich chocolate ganache.', image: '/Donut Chocolate.webp' },
  { id: 'dn2', category: 'donuts', name: 'Strawberry Sprinkle', description: 'Pink strawberry icing topped with rainbow sprinkles.', image: '/Donut Chocolate (2) (1).webp' },
  { id: 'dn3', category: 'donuts', name: 'Cinnamon Sugar', description: 'Classic warm donut tossed in cinnamon and sugar.', image: '/Donut Butter Scotch.webp' },
  { id: 'dn4', category: 'donuts', name: 'Vanilla Custard', description: 'Filled with smooth vanilla custard and dusted with icing sugar.', image: '/Donut Chocolate.webp' },

  // --- BAKERY ESSENTIALS (13) ---
  { id: 'be1', category: 'bakery', name: 'Milk Bread', description: 'Soft, pillowy daily milk bread baked fresh every morning.', image: '/MILK BREAD.webp' },
  { id: 'be2', category: 'bakery', name: 'Brown Bread', description: 'Wholesome whole-wheat brown bread with a tender crumb.', image: '/BROWN BREAD.webp' },
  { id: 'be3', category: 'bakery', name: 'Multigrain Bread', description: 'Hearty loaf packed with roasted seeds and nutritious grains.', image: '/MULTIGRAIN BREAD.webp' },
  { id: 'be4', category: 'bakery', name: 'Sandwich Bread', description: 'Evenly sliced soft bread ideal for café-style toasted sandwiches.', image: '/Sandwich bread.webp' },
  { id: 'be5', category: 'bakery', name: 'Fruit Bread', description: 'Sweet bakery loaf studded with colourful candied tutty-fruity.', image: '/FRUIT BREAD.webp' },
  { id: 'be6', category: 'bakery', name: 'Family Bread', description: 'Generous family-sized fresh white loaf for everyday breakfasts.', image: '/FAMILY BREAD.webp' },
  { id: 'be7', category: 'bakery', name: 'Til Burger Bun', description: 'Fluffy golden burger buns topped with toasted sesame seeds.', image: '/TIL BUN.webp' },
  { id: 'be8', category: 'bakery', name: 'Plain Kulcha', description: 'Light, oven-baked kulchas ready to pair with your favourite curries.', image: '/Kulcha bread.webp' },
  { id: 'be9', category: 'bakery', name: 'Bread Pav', description: 'Classic soft, pull-apart Mumbai-style bakery pav.', image: '/Bread pav.webp' },
  { id: 'be10', category: 'bakery', name: 'Cream Bun', description: 'Fresh sweet bun generously filled with whipped vanilla cream.', image: '/CREAM BUN.webp' },
  { id: 'be11', category: 'bakery', name: 'Croissant', description: 'Flaky, golden-baked butter croissant with delicate layers.', image: '/Crroisant.webp' },
  { id: 'be12', category: 'bakery', name: 'Garlic Loaf', description: 'Aromatic herb and roasted garlic bakery loaf.', image: '/GARLIC LOAF.webp' },
  { id: 'be13', category: 'bakery', name: 'Pizza Base', description: 'Freshly baked pizza bases available in 4", 8", 9" and 10" sizes.', image: '/pizza base.webp' },

  // --- SAVOURIES (14) ---
  { id: 'sv1', category: 'savouries', name: 'Baby Suhal', description: 'Crisp, flaky bite-sized suhal perfect with evening chai.', image: '/CakeTown Baby Suhal Snack Showcase.webp' },
  { id: 'sv2', category: 'savouries', name: 'Methi Matthi', description: 'Traditional spiced matthi infused with aromatic fenugreek leaves.', image: '/CakeTown Methi Mathi Delight.webp' },
  { id: 'sv3', category: 'savouries', name: 'Crispy Namakpara', description: 'Golden, crunchy savoury ribbons seasoned with ajwain and salt.', image: '/Crispy Namak Para Café Delight.webp' },
  { id: 'sv4', category: 'savouries', name: 'Dal Samosa', description: 'Crisp mini samosas stuffed with spiced lentil filling.', image: '/Dal Samosa Café Product Showcase.webp' },
  { id: 'sv5', category: 'savouries', name: 'Mini Kachori', description: 'Flaky golden mini kachoris packed with tangy masala.', image: '/Golden Mini Kachori Product Display.webp' },
  { id: 'sv6', category: 'savouries', name: 'Masala Karela', description: 'Crunchy traditional karela-shaped namkeen tossed in house spices.', image: '/Masala Karela Snack Box and Crisps.webp' },
  { id: 'sv7', category: 'savouries', name: 'Chana Heeng Masala', description: 'Bold, roasted chana snack seasoned with asafoetida and spice.', image: '/Chana heengmasala.webp' },
  { id: 'sv8', category: 'savouries', name: 'Garlic Mixture Namkeen', description: 'Zesty namkeen blend elevated with crispy fried garlic.', image: '/Garlic mixture.webp' },
  { id: 'sv9', category: 'savouries', name: 'Gujarati Cornflakes Namkeen', description: 'Light, sweet-and-spicy crunchy cornflakes chivda mix.', image: '/GUJRATI CORNFLAKES.webp' },
  { id: 'sv10', category: 'savouries', name: 'Hari Kaju Namkeen', description: 'Crunchy cashew-infused savoury mix with fresh herb seasoning.', image: '/HARI KAJU NAMKEEN.webp' },
  { id: 'sv11', category: 'savouries', name: 'Kaju Masoor Namkeen', description: 'Crispy spiced masoor dal paired with roasted cashews.', image: '/KAJU MASOOR NAMKEEN.webp' },
  { id: 'sv12', category: 'savouries', name: 'Khatta Meetha Namkeen', description: 'Classic sweet, tangy, and crunchy all-time favourite namkeen.', image: '/KHATTA MEETHA NAMKEEN.webp' },
  { id: 'sv13', category: 'savouries', name: 'Masala Peanut Namkeen', description: 'Crisp besan-coated peanuts dusted with bold chatpata spices.', image: '/MASALA PEANUT NAMKEEN.webp' },
  { id: 'sv14', category: 'savouries', name: 'Plain Bhujiya Namkeen', description: 'Fine, crisp besan bhujiya seasoned to perfection.', image: '/PLAIN BHUJIYA NAMKEEN.webp' },

  // --- COOKIES & DRY CAKES (21) ---
  { id: 'ck1', category: 'cookies', name: 'Ajwain Jalebi Cookies', description: 'Crisp, savoury-sweet butter cookies swirled with roasted carom seeds.', image: '/AJWAIN JALEBI COOKIES.webp' },
  { id: 'ck2', category: 'cookies', name: 'Badam Laccha Cookies', description: 'Rich butter cookies loaded with delicate sliced almond strands.', image: '/BADAM LACCHA COOKIES.webp' },
  { id: 'ck3', category: 'cookies', name: 'Besan Khatai Cookies', description: 'Melt-in-mouth traditional gram-flour nankhatai baked golden.', image: '/BESAN KHATAI COOKIES.webp' },
  { id: 'ck4', category: 'cookies', name: 'Butter Almond Cookies', description: 'Classic buttery shortbread cookies studded with crunchy almonds.', image: '/BUTTER ALMOND COOKIES.webp' },
  { id: 'ck5', category: 'cookies', name: 'Cake Rusk Cookies', description: 'Twice-baked crisp golden sponge rusks made for dunking in tea.', image: '/CAKE RUSK COOKIES.webp' },
  { id: 'ck6', category: 'cookies', name: 'Chocochip Cookies', description: 'Crunchy bakery cookies generously packed with dark chocolate chips.', image: '/CHOCOCHIP COOKIES.webp' },
  { id: 'ck7', category: 'cookies', name: 'Dryfruit Cookies', description: 'Festive rich cookies loaded with chopped cashews, almonds, and pistachios.', image: '/DRYFRUIT COOKIES.webp' },
  { id: 'ck8', category: 'cookies', name: 'Fruit Cake Rusk Cookies', description: 'Crisp cake rusks studded with sweet candied fruit bits.', image: '/FRUIT CAKE RUSK COOKIES.webp' },
  { id: 'ck9', category: 'cookies', name: 'Fruit Cookies', description: 'Classic tutty-fruity butter cookies loved by all ages.', image: '/FRUIT COOKIES.webp' },
  { id: 'ck10', category: 'cookies', name: 'Honey Oats Cookies', description: 'Wholesome toasted oat cookies naturally sweetened with honey.', image: '/HONEY OATS COOKIES.webp' },
  { id: 'ck11', category: 'cookies', name: 'Jeera Butter Cookies', description: 'Savoury, flaky butter cookies baked with roasted cumin seeds.', image: '/JEERA BUTTER COOKIES.webp' },
  { id: 'ck12', category: 'cookies', name: 'Kesar Pista Cookies', description: 'Royal saffron-infused cookies topped with crunchy green pistachios.', image: '/KESAR PISTA COOKIES.webp' },
  { id: 'ck13', category: 'cookies', name: 'Mango Cookies', description: 'Fruity, melt-in-mouth butter cookies infused with mango flavour.', image: '/MANGO COOKIES.webp' },
  { id: 'ck14', category: 'cookies', name: 'Marble Cookies', description: 'Artisanal swirl of rich cocoa and vanilla butter cookie dough.', image: '/MARBLE COOKIES.webp' },
  { id: 'ck15', category: 'cookies', name: 'Power Seed Cookies', description: 'Nutrient-dense cookies packed with flax, pumpkin, and sunflower seeds.', image: '/POWER SEED COOKIES.webp' },
  { id: 'ck16', category: 'cookies', name: 'Special Coconut Cookies', description: 'Crisp golden cookies rich with toasted desiccated coconut.', image: '/SPECIAL COCONUT COOKIES.webp' },
  { id: 'ck17', category: 'cookies', name: 'Sugarfree Almond Cookies', description: 'Guilt-free crisp almond cookies baked with zero added sugar.', image: '/SUGARFREE ALMOND COOKIES.webp' },
  { id: 'ck18', category: 'cookies', name: 'Til Gud Cookies', description: 'Warm winter-inspired cookies crafted with toasted sesame and jaggery.', image: '/TIL GUD COOKIES.webp' },
  { id: 'ck19', category: 'cookies', name: 'Chocolate Muffin', description: 'Soft, moist double-chocolate bakery muffin baked fresh daily.', image: '/CHOCOLATE MUFFIN.webp' },
  { id: 'ck20', category: 'cookies', name: 'Vanilla Muffin', description: 'Fluffy, golden classic vanilla bean café muffin.', image: '/VANILLA MUFFIN.webp' },
  { id: 'ck21', category: 'cookies', name: 'Dryfruit Muffin', description: 'Rich, tender dry-cake muffin loaded with nuts and candied fruits.', image: '/DRYFRUIT MUFFIN.webp' },
];