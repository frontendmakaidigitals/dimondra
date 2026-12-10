"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { loadStripe } from "@stripe/stripe-js";
import { getDocs, collection } from "firebase/firestore";
import { Check, ArrowUpRight } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";
import { db } from "@/config/firebase";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RadioGroup } from "@/components/ui/radio-group";

export type SubscriptionCardProps = {
  title: string;
  price: string;
  originalPrice: string;
  frequency: "month" | "year";
  badge: string;
  features: string[];
  badgeColor: string;
  id?: string;
};

interface purchaseType {
  id: string;
  packageName: string;
}

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY || "",
);

/**
 * Pricing cards + checkout. Packages are fetched on the server and passed in;
 * everything that depends on the signed-in user stays here on the client.
 */
const Pricing = ({ packages }: { packages: SubscriptionCardProps[] }) => {
  const [paymentMethod, setPaymentMethod] = useState("Stripe");
  const { user, googleSignIn } = useAuth();
  const [purchases, setPurchases] = useState<purchaseType[]>([]);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (user?.email) {
      const getUserPurchases = async () => {
        try {
          const purchasesSnapshot = await getDocs(
            collection(db, "userPaymentInfo", user.email ?? "", "purchases"),
          );

          const allPurchases = purchasesSnapshot.docs.map((doc) => {
            const data = doc.data();
            return {
              id: doc.id,
              packageName: data.packageName ?? "",
            };
          });

          setPurchases(allPurchases);
        } catch (err) {
          console.error("Error fetching user purchases:", err);
        }
      };

      getUserPurchases();
    }
  }, [user]);

  const [shouldCheckout, setShouldCheckout] = useState(false);
  const [checkoutData, setCheckoutData] = useState<{
    price: number | string;
    name: string;
    method: string;
  } | null>(null);

  useEffect(() => {
    if (user && shouldCheckout && checkoutData) {
      handleCheckout(
        checkoutData.price,
        checkoutData.name,
        checkoutData.method,
      );
      setShouldCheckout(false); // reset
      setCheckoutData(null);
    }
  }, [user, shouldCheckout, checkoutData]);

  const handleCheckout = async (
    price: string | number,
    name: string,
    method: string,
  ) => {
    if (method === "Stripe") {
      const stripe = await stripePromise;

      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user?.email,
          name: user?.displayName,
          price: price,
          packageName: name,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API error:", errorText);
        alert(`Error: ${errorText}`);
        return;
      }

      const { id } = await response.json();

      if (!stripe) {
        alert("Stripe failed to load.");
        return;
      }

      const { error } = await stripe.redirectToCheckout({ sessionId: id });

      if (error) alert(error.message);
    } else if (method === "PayPal") {
      try {
        const response = await fetch("/api/create-checkout-paypal", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: user?.email,
            name: user?.displayName,
            price: price,
            packageName: name,
          }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error("PayPal API error:", errorText);
          alert(`Error: ${errorText}`);
          return;
        }

        document.cookie = `user_email=${user?.email}; path=/`;
        document.cookie = `user_name=${user?.displayName}; path=/`;
        document.cookie = `user_price=${price}; path=/`;
        document.cookie = `user_packageName=${name}; path=/`;

        const { approvalUrl } = await response.json();

        if (!approvalUrl) {
          alert("Failed to retrieve PayPal approval URL.");
          return;
        }

        window.location.href = approvalUrl;
      } catch (err) {
        console.error("PayPal redirect error:", err);
        alert("PayPal checkout failed.");
      }
    } else {
      alert("Invalid payment method selected.");
    }
  };

  const handleSigninOrCheckout = (
    price: number | string,
    name: string,
    method: string,
  ) => {
    setClicked(true);
    if (!user) {
      setShouldCheckout(true);
      setCheckoutData({ price, name, method });
      googleSignIn(); // assumed async internally
    } else {
      handleCheckout(price, name, method);
    }
  };

  return (
    <section className="py-12 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/5 bg-dimondra-teal/20 blur-3xl size-[300px] rounded-full" />
      <div className="absolute top-0 left-1/2 -translate-x-1/5 bg-dimondra-tealDark/20 blur-3xl size-[300px] rounded-full" />
      <h1 className="max-w-4xl relative z-10 mb-9 mx-auto text-center font-[600] text-6xl font-sans text-dimondra-black">
        Transparent Pricing
      </h1>
      <div className="grid relative z-10 container grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 ">
        {packages.map((item, idx) => (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.6,
              ease: [0.165, 0.84, 0.44, 1],
              delay: 0.15 * idx,
            }}
            viewport={{ once: true }}
            key={idx}
            className={`rounded-xl overflow-hidden p-4 relative flex flex-col h-full backdrop-filter backdrop-blur-lg border border-slate-700 `}
          >
            {/* Background lights */}
            <div className="w-[800px] h-[70px] bg-white/50 blur-3xl rotate-[-20deg] top-12 absolute left-1/2 -translate-x-1/2" />
            <div className="w-[800px] h-[100px] bg-white/50 blur-3xl rotate-[-20deg] bottom-10 absolute left-1/2 -translate-x-1/2" />

            {/* Top content */}
            <div className="relative z-10">
              <div className="flex justify-between items-center">
                <h2 className="font-dmSans font-[600] text-lg">{item.title}</h2>
                {item.badge ? (
                  <p
                    className={`text-xs px-4 py-[.4rem] border rounded-full text-slate-100 font-rubik font-[500] ${item.badgeColor}`}
                  >
                    {item.badge}
                  </p>
                ) : null}
              </div>

              <h2 className="text-5xl relative font-quicksand flex items-start gap-[2px] font-[500] mt-5">
                {item.originalPrice ? (
                  <>
                    <span className="text-lg text-red-500 line-through">
                      ${item.originalPrice}
                    </span>{" "}
                    &nbsp;
                  </>
                ) : null}
                <span className="text-xl mt-[2px] font-[400]">$</span>
                {item.price}
                <span className="text-xl mt-[6px] font-[400]">/month</span>
              </h2>

              <hr className="border-slate-800/30 my-6" />

              <ul className="space-y-3 mt-6">
                {item.features.map((arr, id) => (
                  <li
                    key={id}
                    className="flex font-quicksand font-[500] relative z-10 items-start gap-2"
                  >
                    <div className="mt-[2px] rounded-full p-1 bg-green-400">
                      <Check className="size-[12px] stroke-green-100" />
                    </div>{" "}
                    {arr}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom button */}
            <div className="mt-auto relative z-10 pt-6">
              {purchases.some(
                (purchase) =>
                  purchase?.packageName?.toLowerCase() ===
                  item.title.toLowerCase(),
              ) ? (
                <motion.button
                  disabled
                  style={{
                    boxShadow: "inset 0 -4px 20px rgba(226, 232, 240, 0.4)",
                  }}
                  className="w-full !bg-[#00929b] !text-[#ffffff] font-rubik border py-[.6rem] flex items-center justify-center gap-2 rounded-xl border-slate-700/10"
                >
                  Already Subscribed
                </motion.button>
              ) : (
                <div className="relative group w-full">
                  {/* Glow ring */}
                  <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-emerald-400 blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-500 z-0"></div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <motion.button
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.165, 0.84, 0.44, 1],
                        }}
                        style={{
                          background:
                            "linear-gradient(135deg, #22d3ee, #3b82f6, #8b5cf6)",
                          boxShadow: `
        0 0 0 3px rgba(59, 130, 246, 0.2),
        0 12px 30px rgba(139, 92, 246, 0.4),
        inset 0 -4px 10px rgba(255, 255, 255, 0.08)
      `,
                          color: "#ffffff",
                        }}
                        className="relative z-10 w-full py-3 rounded-xl font-rubik text-md font-[400] text-white border border-white/10 backdrop-blur-sm flex items-center justify-center gap-2"
                      >
                        Subscribe Now
                        <ArrowUpRight className="ml-1 size-5" />
                      </motion.button>
                    </DialogTrigger>

                    <DialogContent className="max-w-[95%] lg:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Select Your Payment Method</DialogTitle>
                        <DialogDescription>
                          Please choose your preferred payment option below to
                          continue with the subscription.
                        </DialogDescription>
                      </DialogHeader>

                      <RadioGroup
                        defaultValue="Stripe"
                        className="grid mt-4 grid-cols-2 gap-4"
                      >
                        {/* Stripe Option */}
                        <div>
                          <input
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            type="radio"
                            id="stripe"
                            name="payment"
                            value="Stripe"
                            checked={paymentMethod === "Stripe"}
                            className="peer hidden"
                          />
                          <label
                            htmlFor="stripe"
                            className="block cursor-pointer rounded-lg border border-muted bg-background p-4 text-center peer-checked:border-primary peer-checked:ring-2 peer-checked:ring-primary transition"
                          >
                            <img
                              src="/Stripe.png"
                              alt="Stripe"
                              className="mx-auto mb-3 h-10 w-auto object-contain"
                            />
                            <div className=" font-medium">Stripe</div>
                            <p className="text-sm text-muted-foreground">
                              Pay securely via card
                            </p>
                          </label>
                        </div>

                        {/* PayPal Option */}
                        <div>
                          <input
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            type="radio"
                            id="paypal"
                            name="payment"
                            value="PayPal"
                            checked={paymentMethod === "PayPal"}
                            className="peer hidden"
                          />
                          <label
                            htmlFor="paypal"
                            className="block cursor-pointer rounded-lg border border-muted bg-background p-4 text-center peer-checked:border-primary peer-checked:ring-2 peer-checked:ring-primary transition"
                          >
                            <img
                              src="/paypal.png"
                              alt="PayPal"
                              className="mx-auto mb-3 h-10 w-auto object-contain"
                            />
                            <div className=" font-medium">PayPal</div>
                            <p className="text-sm text-muted-foreground">
                              Use your PayPal account
                            </p>
                          </label>
                        </div>
                      </RadioGroup>

                      <DialogFooter className="mt-6">
                        <button
                          disabled={clicked}
                          className={`px-4 py-[.4rem] bg-green-800 text-slate-50 rounded-lg disabled:bg-slate-500`}
                          onClick={() =>
                            handleSigninOrCheckout(
                              item.price,
                              item.title,
                              paymentMethod,
                            )
                          }
                        >
                          Continue
                        </button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
