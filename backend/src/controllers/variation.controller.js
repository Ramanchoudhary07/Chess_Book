import variationService from "../services/variation.service.js";

const getVariations = async (req, res) => {
  try {
    const openingId = req.body;
    const variations = await variationService.getVariation({ openingId });
    res.status(200).json({ status: "success", data: variations });
  } catch (error) {
    console.log("error in Variation Controller: ", error);
  }
};

const addVariation = async (req, res) => {
  try {
    const data = req.body;
    const variation = await variationService.addVariation(data);
    res.status(200).json({ status: "success", data: variation });
  } catch (error) {
    console.log("error in Variation Controller: ", error);
  }
};

export default { getVariations, addVariation };
