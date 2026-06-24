import { prisma } from "../config/db.js";

const getAllOpenings = async () => {
  return await prisma.opening.findMany({ include: { variations: true } });
};

const addOpening = async (opening) => {
  await prisma.opening.create({ data: opening });
  return await prisma.opening.findMany({ include: { variations: true } });
};

export default { getAllOpenings, addOpening };
