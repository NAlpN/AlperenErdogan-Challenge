import { Transaction } from "@mysten/sui/transactions";

export const createHero = (
  packageId: string,
  name: string,
  imageUrl: string,
  power: string,
) => {
  const tx = new Transaction();

  // power string → BigInt → u64
  const powerU64 = BigInt(power);

  tx.moveCall({
    // STUDENT_GUIDE notuna göre target module: 'arena'
    target: `${packageId}::arena::create_hero`,
    arguments: [
      tx.pure.string(name),
      tx.pure.string(imageUrl),
      tx.pure.u64(powerU64),
    ],
  });

  return tx;
};