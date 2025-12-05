import { Transaction } from "@mysten/sui/transactions";

export const listHero = (
  packageId: string,
  heroId: string,
  priceInSui: string,
) => {
  const tx = new Transaction();

  // 1 SUI = 1_000_000_000 MIST
  const priceInMist = BigInt(priceInSui) * 1_000_000_000n;

  tx.moveCall({
    target: `${packageId}::marketplace::list_hero`,
    arguments: [
      tx.object(heroId),          // Hero object
      tx.pure.u64(priceInMist),  // price in MIST
    ],
  });

  return tx;
};