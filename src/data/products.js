// Mock product data — replace with a real API call later if needed.
//
// Images: each product links directly to a real, hand-picked photo of that
// exact kind of item from Pexels (free stock photos, no sign-up required),
// chosen to avoid photos of people. `icon` is a backup shown automatically
// if a photo ever fails to load (e.g. no internet connection).

const img = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`;

const products = [
  { id: 1, name: 'Wireless Over-Ear Headphones', price: 2499, category: 'Electronics', rating: 4.5, icon: '🎧', image: img(3394648) },
  { id: 2, name: 'Smartwatch Series 6', price: 5999, category: 'Electronics', rating: 4.2, icon: '⌚', image: img(31406903) },
  { id: 3, name: 'Bluetooth Portable Speaker', price: 1899, category: 'Electronics', rating: 4.0, icon: '🔊', image: img(4917455) },
  { id: 4, name: '65-inch 4K Smart TV', price: 42999, category: 'Electronics', rating: 4.6, icon: '📺', image: img(1181734) },
  { id: 5, name: 'Noise Cancelling Earbuds', price: 3299, category: 'Electronics', rating: 4.4, icon: '🎵', image: img(33298188) },

  { id: 6, name: "Men's Running Shoes", price: 1799, category: 'Fashion', rating: 4.3, icon: '👟', image: img(2529148) },
  { id: 7, name: 'Slim Fit Cotton Shirt', price: 899, category: 'Fashion', rating: 3.9, icon: '👕', image: img(11671964) },
  { id: 8, name: 'Leather Handbag', price: 2299, category: 'Fashion', rating: 4.4, icon: '👜', image: img(4339598) },
  { id: 9, name: 'Denim Jacket', price: 1599, category: 'Fashion', rating: 4.1, icon: '🧥', image: img(6765179) },
  { id: 10, name: 'Aviator Sunglasses', price: 1199, category: 'Fashion', rating: 4.0, icon: '🕶️', image: img(27353350) },

  { id: 11, name: 'Non-Stick Cookware Set', price: 2999, category: 'Home & Kitchen', rating: 4.5, icon: '🍳', image: img(5782042) },
  { id: 12, name: 'Air Fryer 4L', price: 3499, category: 'Home & Kitchen', rating: 4.7, icon: '🔌', image: img(35285814) },
  { id: 13, name: 'Memory Foam Pillow', price: 799, category: 'Home & Kitchen', rating: 4.0, icon: '🛏️', image: img(3030684) },
  { id: 14, name: 'Ceramic Dinner Set (24pc)', price: 1999, category: 'Home & Kitchen', rating: 4.3, icon: '🍽️', image: img(11065504) },

  { id: 15, name: 'Yoga Mat with Carry Strap', price: 699, category: 'Sports', rating: 4.2, icon: '🧘', image: img(4793328) },
  { id: 16, name: 'Adjustable Dumbbell Set', price: 4499, category: 'Sports', rating: 4.6, icon: '🏋️', image: img(4162451) },
  { id: 17, name: 'Cricket Bat — Willow', price: 2199, category: 'Sports', rating: 4.1, icon: '🏏', image: img(20652481) },
  { id: 18, name: 'Cycling Helmet', price: 1299, category: 'Sports', rating: 3.8, icon: '🚴', image: img(28104636) },

  { id: 19, name: 'Vitamin C Face Serum', price: 649, category: 'Beauty', rating: 4.5, icon: '🧴', image: img(29675497) },
  { id: 20, name: 'Herbal Shampoo 400ml', price: 349, category: 'Beauty', rating: 4.2, icon: '🚿', image: img(8478987) },
  { id: 21, name: 'Matte Lipstick Set', price: 799, category: 'Beauty', rating: 4.3, icon: '💄', image: img(3373740) },
];

export default products;
