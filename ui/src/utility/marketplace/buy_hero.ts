import { Transaction } from "@mysten/sui/transactions";

export const buyHero = (
  packageId: string,
  listHeroId: string,
  priceInSui: string
) => {
  const tx = new Transaction();
  
  // 1 SUI = 1_000_000_000 MIST
  const priceInMist = BigInt(priceInSui) * 1_000_000_000n;

  // Ödeme için coin böl
  const [paymentCoin] = tx.splitCoins(tx.gas, [priceInMist]);

  tx.moveCall({
    target: `${packageId}::marketplace::buy_hero`,
    arguments: [
      tx.object(listHeroId), // ListHero object
      paymentCoin,           // Coin<SUI> payment
    ],
  });
    
  return tx;
};