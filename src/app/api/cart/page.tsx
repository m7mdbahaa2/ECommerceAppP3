"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCart } from "@/context/cartContext";
import { removeUserCart } from "@/services/cart.service";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";

export default function CartPage() {
  const { cartDetails, setCartDetails } = useCart();

  async function removeCartItems() {
    const res = await removeUserCart();
    if (res?.message === "success") {
      toast.success("Cart is cleared successfully");
      setCartDetails(null);
    } else {
      toast.error("Failed to clear the cart");
    }
  }

  return (
    <>
      {cartDetails && (
        <>
          <section className="mb-20">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead className="text-right">Subtotal</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {cartDetails.data.products.map((product) => (
                  <TableRow key={product._id}>
                    <TableCell className="font-medium">
                      <Image
                        src={product.product.imageCover}
                        alt={product.product.title}
                        width={100}
                        height={100}
                      />
                      <h2>{product.product.title}</h2>
                    </TableCell>
                    <TableCell>{product.price}</TableCell>
                    <TableCell>{product.count}</TableCell>
                    <TableCell className="text-right">
                      {product.price * product.count}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex justify-between">
              <Button variant={"outline"}>
                <Link href="products">return to shop</Link>
              </Button>
              <Button onClick={removeCartItems} variant={"destructive"}>
                Remove All
              </Button>
            </div>
          </section>
          <section>
            <div className="flex items-center justify-between w5/12 gap-4">
              <Input placeholder="Coupon Code" />
              <Button variant={"destructive"}>Apply</Button>
            </div>

            <div>
              <h3>Cart Total</h3>
              <ul className="divide-y divide-gray-950">
                <li className="py-6 flex justify-between">
                  <span>SubTotal:</span>
                  <span>{cartDetails.data.price} EGP</span>
                </li>
                <li className="py-6 flex justify-between">
                  <span>Shipping:</span>
                  <span>Free</span>
                </li>
                <li className="py-6 flex justify-between">
                  <span>Total:</span>
                  <span>{cartDetails.data.price} EGP</span>
                </li>
              </ul>
              <div className="flex justify-center">
                <Button variant={"destructive"}>Checkout</Button>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
