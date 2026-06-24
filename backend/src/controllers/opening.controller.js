import openingService from "../services/opening.service.js";

const getOpenings = async (req, res) => {
  try {
    const openings = await openingService.getAllOpenings();
    res.status(200).json({ status: "success", data: openings });
  } catch (error) {
    console.log("error in opening Controller: ", error);
  }
};

const addNewOpening = async (req, res) => {
  try {
    const data = req.body;

    const newOpenings = await openingService.addOpening(data);
    res.status(200).json({ status: "success", data: newOpenings });
  } catch (error) {
    console.log("error in opening Controller: ", error);
  }
};

export default { getOpenings, addNewOpening };
