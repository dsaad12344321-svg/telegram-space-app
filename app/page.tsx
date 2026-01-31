"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    Telegram: any;
    show_10544894: any;
  }
}

export default function Home() {
  const [telegramId, setTelegramId] = useState<number | null>(null);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;

    if (tg) {
      tg.ready();
      tg.expand();

      const user = tg.initDataUnsafe?.user;
      if (user?.id) {
        setTelegramId(user.id);
        console.log("Telegram ID:", user.id);
      }
    }
  }, []);

  const showRewardAd = async () => {
    if (!telegramId) {
      alert("Telegram user not detected");
      return;
    }

    try {
      await window.show_10544894();
      rewardUser(telegramId);
    } catch (e) {
      console.log("Ad error", e);
    }
  };

  const rewardUser = (id: number) => {
    // هنا تقدر:
    // - تزود نقاط
    // - تبعت للسيرفر
    alert(`Reward granted for user ${id}`);
  };

  return (
    <main className="min-h-screen bg-space flex items-center justify-center">
      <div className="glass-card">
        <div className="logo">
          <img src="/eth.jpg" alt="Reward" />
        </div>

        <button onClick={showRewardAd} className="reward-btn">
          Get Reward
        </button>

        {telegramId && (
          <p className="user-id">ID: {telegramId}</p>
        )}
      </div>
    </main>
  );
}
