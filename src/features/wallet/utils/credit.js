export const convertCredit = (credits) => {
  const numCredits = Number(credits);
  if (!numCredits || Number.isNaN(Number(credits))) return 0;
  return Math.round((numCredits / 60) * 100) / 100;
};
