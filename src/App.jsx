import './App.css'
import Nav from './components/Nav'
import Footer from './components/Footer'
import { Routes ,  Route} from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Menu from './pages/Menu'
import Checkout from './pages/Checkout'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Profile from './pages/Profile'
import ProtectedRouter from './components/ProtectedRouter'
import ProductDetail from './pages/ProductDetail'
import NotFound from './pages/NotFound'


function App() {
  

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-coffee-cream focus:px-4 focus:py-3 focus:text-coffee-espresso"
      >
        Skip to main content
      </a>
      < Nav/>
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/cart" element={<Cart />}/>
          <Route path="/menu" element={<Menu />}/>
          <Route path="/checkout" element={
            <ProtectedRouter>
               <Checkout />
             </ProtectedRouter> } />
           
          <Route path='/signin' element={<Signin />}/>
          <Route path='/signup'element={<Signup />}/>
          <Route path='/profile' element={
            <ProtectedRouter>
              <Profile />
            </ProtectedRouter>
          }/>
          <Route path='/product/:productId' element={<ProductDetail />}/>
          <Route path='*' element={<NotFound />}/>
          </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
