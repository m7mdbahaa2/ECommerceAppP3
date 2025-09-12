"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { AlertCircleIcon, BadgeCheckIcon, CheckIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

import { Heart, MenuIcon, ShoppingCart, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useCart } from "@/context/cartContext";

const links = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Brands",
    path: "/brands",
  },
  {
    name: "Categories",
    path: "/categories",
  },
  {
    name: "Products",
    path: "/products",
  },
];

const Navbar = () => {
  const { data: session, status } = useSession();

  const { cartDetails } = useCart();

  return (
    <section className="py-4">
      <div className="container mx-auto">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-semibold tracking-tighter">
              Exclusive
            </span>
          </Link>

          {/* Desktop */}
          <NavigationMenu className="hidden lg:flex items-center gap-6">
            <NavigationMenuList>
              {links.map((link, idx) => (
                <NavigationMenuItem key={idx}>
                  <NavigationMenuLink
                    href={link.path}
                    className={navigationMenuTriggerStyle()}
                  >
                    {link.name}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>

            <div className="flex items-center gap-4">
              {status === "loading" ? (
                <span>loading...</span>
              ) : status === "unauthenticated" ? (
                <>
                  <Button variant="outline" asChild>
                    <Link href="/signin">Sign in</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/signup">Sign up</Link>
                  </Button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-4">
                    <Badge
                      className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                      variant="destructive"
                    >
                      2
                    </Badge>

                    <Link href="/wishlist" className="font-medium">
                      <Heart className="size-6" />
                    </Link>
                    <Link href="/cart" className="font-medium relative">
                      <Badge
                        className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums absolute -top-2 -right-2"
                        variant="destructive"
                      >
                        {cartDetails?.numOfCartItems || 0}
                      </Badge>
                      <ShoppingCart className="size-6" />
                    </Link>

                    <DropdownMenu>
                      <DropdownMenuTrigger>
                          <User className="size-5" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Link href="/profile">Profile</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="cursor-pointer"
                          onClick={() => signOut({ callbackUrl: "/signin" })}
                        >
                          Sign Out
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </>
              )}
            </div>
          </NavigationMenu>

          {/* Mobile */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outline" size="icon">
                <MenuIcon className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="max-h-screen overflow-auto">
              <SheetHeader>
                <SheetTitle>
                  <Link href="/" className="flex items-center gap-2">
                    <span className="text-lg font-semibold tracking-tighter">
                      Exclusive
                    </span>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col p-4">
                <div className="flex flex-col gap-6">
                  {links.map((link, idx) => (
                    <Link href={link.path} key={idx} className="font-medium">
                      {link.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-4">
                  {status === "loading" ? (
                    <span>loading...</span>
                  ) : status === "unauthenticated" ? (
                    <>
                      {" "}
                      <Button variant="outline" asChild>
                        <Link href="/signin">Sign in</Link>
                      </Button>
                      <Button asChild>
                        <Link href="/signup">Sign up</Link>
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-4">
                        <Badge
                          className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                          variant="destructive"
                        >
                          2
                        </Badge>

                        <Link href="/wishlist" className="font-medium">
                          <Heart className="size-8" />
                        </Link>
                        <Link href="/wishlist" className="font-medium">
                          <Badge
                            className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
                            variant="destructive"
                          >
                            {cartDetails?.numOfCartItems || 0}
                          </Badge>

                          <ShoppingCart className="size-8" />
                        </Link>

                        <Button asChild>
                          <Link
                            onClick={() => signOut({ callbackUrl: "/signin" })}
                            href="signin"
                          >
                            Sign Out
                          </Link>
                        </Button>

                        <DropdownMenu>
                          <DropdownMenuContent>
                            <DropdownMenuLabel>My Account</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Link href="/profile">Profile</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="cursor-pointer"
                              onClick={() =>
                                signOut({ callbackUrl: "/signin" })
                              }
                            >
                              Sign Out
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      {/* <Button variant='outline' onClick={() => signOut({callbackUrl:"/signin"})}>
                    Sign Out
                  </Button> */}
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </section>
  );
};

export default Navbar;
