import { getUserCart } from "@/services/cart.service";
import { createContext, useContext, useEffect, useState } from "react";
import React from "react";
import { set } from "zod";


interface ICartContext{
  cartDetails: any;
  setCartDetails: React.Dispatch<React.SetStateAction<ICartResponse | null>>;
}

const CartContext = createContext<ICartContext | null>(null);

export function CartContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cartDetails, setCartDetails] = useState(null);

  useEffect(() => {
    async function getCartDetails() {
      const data = await getUserCart();
      setCartDetails(data);
    }
    getCartDetails();
  }, []);

  return (
    <CartContext.Provider value={{ cartDetails, setCartDetails }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
