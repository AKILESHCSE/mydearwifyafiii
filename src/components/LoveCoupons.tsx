/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Ticket, CheckCircle, Gift, Compass, Flame, Smile, Sparkles } from "lucide-react";

interface Coupon {
  id: string;
  title: string;
  description: string;
  icon: string;
  code: string;
  bgColor: string;
  borderColor: string;
  badgeColor: string;
}

const couponsData: Coupon[] = [
  {
    id: "coupon_icecream",
    title: "Midnight Ice Cream Date 🍦",
    description: "Good for one late-night drive to get your absolute favorite dessert, with sweet quiet talks.",
    icon: "Compass",
    code: "ICECREAM-MIDNIGHT-LOVE",
    bgColor: "from-pink-500/10 to-rose-500/5",
    borderColor: "border-pink-500/20",
    badgeColor: "bg-pink-500/10 text-pink-600 dark:text-pink-300",
  },
  {
    id: "coupon_hug",
    title: "Endless Warm Hug 🤗",
    description: "Whenever you feel tired, cold, or just need peace. Redeem for an extra-long comforting squeeze.",
    icon: "Heart",
    code: "HUG-COZY-WARMTH",
    bgColor: "from-purple-500/10 to-indigo-500/5",
    borderColor: "border-purple-500/20",
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-300",
  },
  {
    id: "coupon_forgiveness",
    title: "No-Argument Pass 🎟️",
    description: "Instantly dissolve any minor disagreement or silent mood. Habib will immediately buy you something nice or give you a warm kiss.",
    icon: "Smile",
    code: "PEACE-TREATY-EST2023",
    bgColor: "from-amber-500/10 to-orange-500/5",
    borderColor: "border-amber-500/20",
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
  },
  {
    id: "coupon_meal",
    title: "Special Dinner Cooked by Habib 🍳",
    description: "Good for a delicious homemade meal or dinner delivery on a lazy day, prepared/ordered with endless care.",
    icon: "Flame",
    code: "CHEF-HABIB-DELUXE",
    bgColor: "from-red-500/10 to-rose-500/5",
    borderColor: "border-red-500/20",
    badgeColor: "bg-red-500/10 text-red-600 dark:text-red-300",
  },
  {
    id: "coupon_dua",
    title: "Tahajjud Dua Bond 🤲",
    description: "A guaranteed dedicated segment in our prayer where we thank Allah for bringing us together and pray for our future home.",
    icon: "Sparkles",
    code: "JANNAH-PARTNERS-FOREVER",
    bgColor: "from-teal-500/10 to-emerald-500/5",
    borderColor: "border-teal-500/20",
    badgeColor: "bg-teal-500/10 text-teal-600 dark:text-teal-300",
  },
  {
    id: "coupon_pamper",
    title: "A Day of Royal Treatment 👑",
    description: "Habib will treat you like the complete queen you are. Full pampering, zero chores, and maximum laughs.",
    icon: "Gift",
    code: "QUEEN-AFIII-PAMPER",
    bgColor: "from-violet-500/10 to-pink-500/5",
    borderColor: "border-violet-500/20",
    badgeColor: "bg-violet-500/10 text-violet-600 dark:text-violet-300",
  },
];

export default function LoveCoupons() {
  const [redeemedCoupons, setRedeemedCoupons] = useState<Record<string, boolean>>({});
  const [activeOverlay, setActiveOverlay] = useState<Coupon | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("afiii_redeemed_coupons");
    if (saved) {
      try {
        setRedeemedCoupons(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleRedeem = (coupon: Coupon) => {
    if (redeemedCoupons[coupon.id]) return;
    setActiveOverlay(coupon);
  };

  const confirmRedemption = () => {
    if (!activeOverlay) return;
    const updated = { ...redeemedCoupons, [activeOverlay.id]: true };
    setRedeemedCoupons(updated);
    localStorage.setItem("afiii_redeemed_coupons", JSON.stringify(updated));
    setActiveOverlay(null);
  };

  return (
    <section id="coupons-section" className="relative py-20 px-4 md:px-8 z-20 overflow-hidden">
      {/* Absolute grid lines decoration */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-pink-500 bg-pink-500/10 dark:bg-pink-500/20 px-4.5 py-1.5 rounded-full border border-pink-400/20">
            For Afiii
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-white mt-4 tracking-tight">
            Digital Love Coupons
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-gray-450 mt-2 max-w-lg mx-auto">
            My sweet queen, you can redeem these special vouchers anytime! Click on any coupon to claim it instantly.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-500 to-purple-600 rounded-full mx-auto mt-4" />
        </div>

        {/* Coupon Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {couponsData.map((coupon, i) => {
            const isClaimed = redeemedCoupons[coupon.id];
            return (
              <motion.div
                key={coupon.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: isClaimed ? 0 : -5 }}
                className={`relative p-6 sm:p-7 rounded-[28px] border bg-gradient-to-br ${coupon.bgColor} ${coupon.borderColor} ${
                  isClaimed ? "opacity-60 saturate-50" : ""
                } backdrop-blur-md shadow-lg flex flex-col justify-between overflow-hidden group`}
              >
                {/* Tickets/Coupons cutout border notch style */}
                <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 rounded-full bg-neutral-950/10 dark:bg-neutral-950 border-r border-rose-100 dark:border-purple-950" />
                <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-neutral-950/10 dark:bg-neutral-950 border-l border-rose-100 dark:border-purple-950" />

                {/* Dashed tear-line */}
                <div className="absolute top-0 bottom-0 left-6 border-l border-dashed border-neutral-300 dark:border-neutral-800 pointer-events-none select-none opacity-20" />

                <div className="pl-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border border-pink-400/20 ${coupon.badgeColor}`}>
                      {isClaimed ? "Claimed ✓" : "Active Voucher"}
                    </span>
                    <Ticket className={`w-5 h-5 ${isClaimed ? "text-neutral-500" : "text-pink-500 animate-pulse"}`} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-extrabold text-neutral-800 dark:text-neutral-100 tracking-tight leading-snug">
                      {coupon.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-gray-300 font-medium leading-relaxed">
                      {coupon.description}
                    </p>
                  </div>
                </div>

                <div className="pl-6 pt-5 mt-4 border-t border-rose-100/30 dark:border-neutral-800/40 flex items-center justify-between">
                  <div className="font-mono text-[10px] tracking-widest text-neutral-400 dark:text-gray-500 uppercase">
                    Code: <span className="font-semibold text-neutral-600 dark:text-neutral-350">{coupon.code.slice(0, 8)}...</span>
                  </div>
                  
                  {isClaimed ? (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-bold select-none">
                      <CheckCircle className="w-4 h-4" />
                      <span>Redeemed</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleRedeem(coupon)}
                      className="px-3.5 py-1.5 rounded-full text-[11px] font-extrabold bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-white shadow-sm active:scale-95 transition-all cursor-pointer"
                    >
                      Redeem Coupon
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Redemption Overlay Screen */}
      <AnimatePresence>
        {activeOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-lg flex items-center justify-center p-4 z-50 overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-neutral-900 border border-pink-500/30 rounded-[36px] max-w-md w-full p-6 sm:p-8 relative overflow-hidden text-center shadow-2xl"
            >
              {/* Stars particles */}
              <div className="absolute top-4 right-4 text-pink-400/20 select-none animate-pulse">
                <Gift className="w-12 h-12" />
              </div>

              <div className="w-16 h-16 rounded-full bg-pink-500/10 border border-pink-400/20 flex items-center justify-center mx-auto mb-6">
                <Ticket className="w-8 h-8 text-pink-500 animate-[bounce_2s_infinite]" />
              </div>

              <h2 className="text-2xl font-black text-white tracking-tight">
                Redeem Love Coupon?
              </h2>
              <p className="text-sm text-gray-300 mt-3 font-medium px-4 leading-relaxed">
                You are claiming <strong className="text-pink-400">"{activeOverlay.title}"</strong>. This voucher guarantees fulfillment by Habib. Click below to lock in the request!
              </p>

              <div className="bg-black/40 border border-neutral-800 rounded-2xl p-4.5 my-6">
                <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-1">
                  Redemption Code for Habib:
                </div>
                <div className="font-mono text-xs text-pink-300 font-extrabold tracking-widest bg-pink-500/5 px-3 py-1.5 rounded-lg border border-pink-500/10">
                  {activeOverlay.code}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveOverlay(null)}
                  className="flex-1 px-5 py-3 rounded-full text-xs font-bold text-gray-400 hover:text-white bg-neutral-800 hover:bg-neutral-750 transition-colors cursor-pointer"
                >
                  Go Back
                </button>
                <button
                  onClick={confirmRedemption}
                  className="flex-1 px-5 py-3 rounded-full text-xs font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 text-white shadow-xl hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
                >
                  Yes, Redeem! ❤️
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
