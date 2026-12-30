import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import { getCart, getFavourites, getProducts, saveCart, saveFavourites, saveProducts } from './data/storage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminLogin from './pages/AdminLogin';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Favourites from './pages/Favourites';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

function UserRoute({ children }) { return localStorage.getItem('rh_user') ? children : <Navigate to="/" replace/>; }
function AdminRoute({ children }) { return localStorage.getItem('rh_admin') === 'yes' ? children : <Navigate to="/admin-login" replace/>; }

export default function App() {
  const [products, setProducts] = useState(getProducts);
  const [cart, setCart] = useState(getCart);
  const [favourites, setFavourites] = useState(getFavourites);
  const location = useLocation();
  useEffect(() => saveProducts(products), [products]);
  useEffect(() => saveCart(cart), [cart]);
  useEffect(() => saveFavourites(favourites), [favourites]);
  function addToCart(product) { const found = cart.find(item => item.id === product.id); setCart(found ? cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...cart, { ...product, quantity: 1 }]); alert('Added to cart'); }
  function toggleFavourite(product) { setFavourites(favourites.includes(product.id) ? favourites.filter(id => id !== product.id) : [...favourites, product.id]); }
  const categoryProps = { onAdd: addToCart, onFavourite: toggleFavourite, favourites };
  const isLoginPage = ['/', '/signup', '/admin-login'].includes(location.pathname);
  return <>{!isLoginPage && <Header/>}<Routes>
    <Route path="/" element={<Login/>}/><Route path="/signup" element={<Signup/>}/><Route path="/admin-login" element={<AdminLogin/>}/>
    <Route path="/home" element={<UserRoute><Home products={products} {...categoryProps}/></UserRoute>}/>
    <Route path="/electronics" element={<UserRoute><CategoryPage title="Electronics" products={products.filter(p => p.category === 'Electronics')} {...categoryProps}/></UserRoute>}/>
    <Route path="/fashion" element={<UserRoute><CategoryPage title="Fashion" products={products.filter(p => p.category === 'Fashion')} {...categoryProps}/></UserRoute>}/>
    <Route path="/jewellery" element={<UserRoute><CategoryPage title="Jewellery" products={products.filter(p => p.category === 'Jewellery')} {...categoryProps}/></UserRoute>}/>
    <Route path="/furniture" element={<UserRoute><CategoryPage title="Furniture" products={products.filter(p => p.category === 'Furniture')} {...categoryProps}/></UserRoute>}/>
    <Route path="/product/:id" element={<UserRoute><ProductDetails products={products} {...categoryProps}/></UserRoute>}/>
    <Route path="/cart" element={<UserRoute><Cart cart={cart} onRemove={id => setCart(cart.filter(item => item.id !== id))} onQuantity={(id, quantity) => setCart(cart.map(item => item.id === id ? { ...item, quantity } : item))}/></UserRoute>}/>
    <Route path="/favourites" element={<UserRoute><Favourites products={products} {...categoryProps}/></UserRoute>}/>
    <Route path="/checkout" element={<UserRoute><Checkout cart={cart} clearCart={() => setCart([])}/></UserRoute>}/>
    <Route path="/my-orders" element={<UserRoute><MyOrders/></UserRoute>}/>
    <Route path="/admin" element={<AdminRoute><AdminDashboard products={products} setProducts={setProducts}/></AdminRoute>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></>;
}
