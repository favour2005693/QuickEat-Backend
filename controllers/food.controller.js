import Food from "../models/FoodModel.js";
const createFood = async (req, res) => {
    try {
        const { name, price, category} = req.body;

        const food = await Food.create({
             name, price, category
        });
        res.status(201).json({
            message: "successfully created", food
        })
    } catch (error) {
         res.status(500).json({
            message: "Failded to create food", 
            error: error.message
        })
    }
}

export default createFood