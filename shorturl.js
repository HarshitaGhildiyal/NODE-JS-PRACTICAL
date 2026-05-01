const { default: mongoose } = require("mongoose");

const shortURLschema =new mongoose.Schema({
    shortId:{type:String,require:true,unique:true},longURL:{ type:String,require:true},
    timestamps:true
});
module.exports=mongoose.module(shortURLschema);
