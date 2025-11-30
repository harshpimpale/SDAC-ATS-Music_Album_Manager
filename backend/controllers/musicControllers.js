const Music = require("../models/Music");


const displayAll = async(req, res) => {
    try {
        const data = await Music.find({});
        res.json({success: true, data: data});
    } catch (error) {
        console.log(error);
        res.json({success: false, data: error})
    }
}

const addMusic = async(req, res) => {
    try {
        const data = req.body;
        const result = await Music.create(data);
        console.log("Data Added"+res);
        res.json({success: true, data: result});
    } catch (error) {
        console.log(error);
        res.json({success: false, data: error})
    }
}

const editMusic = async(req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const result = await Music.findByIdAndUpdate({_id: id}, data);
        console.log("Data Edited"+result);
        res.json({success: true, data: result});
    } catch (error) {
        console.log(error);
        res.json({success: false, data: error})
    }
}

const getOneMusic = async(req, res) => {
    try {
        const id = req.params.id;
        const result = await Music.findById({_id: id});
        console.log("Data found"+result);
        res.json({success: true, data: result});
    } catch (error) {
        console.log(error);
        res.json({success: false, data: error})
    }
}

const deleteMusic = async(req, res) => {
    try {
        const id = req.params.id;
        const result = await Music.findByIdAndDelete({_id: id});
        console.log("Data Deleted "+result);
        res.json({success: true, data: result});
    } catch (error) {
        console.log(error);
        res.json({success: false, data: error})
    }
}

module.exports = {displayAll, addMusic, editMusic, getOneMusic, deleteMusic}