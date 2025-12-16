import { Routes, Route, Navigate } from "react-router-dom"
import { useState } from "react"

import { WelcomePage } from "./components/welcome/WelcomePage"
import { LoginPage } from "./components/auth/LoginPage"
import { RegisterPage } from "./components/auth/RegisterPage"
import { CatalogPage } from "./components/catalog/CatalogPage"
import { ItemDetailPage } from "./components/catalog/ItemDetailPage"
import { PlaceOrderPage } from "./components/orders/PlaceOrderPage"
import { OrdersPage } from "./components/orders/OrdersPage"
import { ProfilePage } from "./components/profile/ProfilePage"
import { NavigationBar } from "./components/layout/NavigationBar"

export const App = () => {
  const [currentUser, setCurrentUser] = useState(null)

  return (
    <>
      {currentUser && <NavigationBar handleLogout={() => setCurrentUser(null)} />}

      <Routes>
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/welcome/login" element={<LoginPage setCurrentUser={setCurrentUser} />} />
        <Route path="/welcome/createaccount" element={<RegisterPage setCurrentUser={setCurrentUser} />} />

        <Route path="/catalog" element={currentUser ? <CatalogPage /> : <Navigate to="/welcome/login" />} />
        <Route path="/catalog/:itemId" element={currentUser ? <ItemDetailPage /> : <Navigate to="/welcome/login" />} />
        <Route path="/placeOrder" element={currentUser ? <PlaceOrderPage currentUser={currentUser} /> : <Navigate to="/welcome/login" />} />
        <Route path="/orders" element={currentUser ? <OrdersPage currentUser={currentUser} /> : <Navigate to="/welcome/login" />} />
        <Route path="/profile" element={currentUser ? <ProfilePage currentUser={currentUser} /> : <Navigate to="/welcome/login" />} />

        <Route path="*" element={<Navigate to="/welcome" />} />
      </Routes>
    </>
  )
}
