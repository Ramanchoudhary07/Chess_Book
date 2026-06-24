import { prisma } from "../config/db.js";

const getVariation = async ({ openingId }) => {
  const openings = await prisma.opening.findUnique({
    where: { id: openingId },
    include: { variations: true },
  });

  return openings.variations;
};

const addVariation = async (variation) => {
  return await prisma.variation.create({ data: variation });
};

export default { getVariation, addVariation };
