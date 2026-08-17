import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    name:{
        type: String,
        require: true,
        trim: true
    },
    price:{
        type: Number,
        require: true,
        min: 0
    },
    category:{
        type: String,
        require: true,
        trim: true
    },
    
},
{
        timestamps: true
    }
   )

const Food = mongoose.model("Food", foodSchema);

export default Food;