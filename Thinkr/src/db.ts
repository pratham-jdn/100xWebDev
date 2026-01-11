import mongoose, {model, Schema} from "mongoose";

mongoose.connect("mongodb+srv://pratham_jdn:pratham@cluster0.hfzkh7g.mongodb.net/ThinkrDB?retryWrites=true&w=majority");

const userSchema = new Schema({
    username: {type: String, unique: true},
    password: String,
})

export const userModel = model("User", userSchema);