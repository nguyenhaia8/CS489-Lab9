"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTopic = exports.updateTopic = exports.getAllTopic = exports.createTopic = void 0;
const topicModel_1 = require("../models/topicModel");
const createTopic = async (req, res) => {
    try {
        const { title, description } = req.body;
        const newTopic = await topicModel_1.TopicModel.create({
            name: title,
            description,
        });
        res.status(201).json({
            success: true,
            data: {
                topicId: newTopic._id,
                title: newTopic.name,
                description: newTopic.description,
            },
        });
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "Something went wrong" });
        }
    }
};
exports.createTopic = createTopic;
const getAllTopic = async (req, res) => {
    try {
        const allTopic = await topicModel_1.TopicModel.find({});
        if (allTopic.length == 0) {
            res.json({ success: false, data: [] });
        }
        else {
            res.json({ success: true, data: allTopic });
        }
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "Something went wrong" });
        }
    }
};
exports.getAllTopic = getAllTopic;
const updateTopic = async (req, res) => {
    try {
        const { topic_id } = req.params;
        const { title, description } = req.body;
        const result = await topicModel_1.TopicModel.updateOne({ _id: topic_id }, {
            name: title,
            description: description,
        });
        if (result.modifiedCount === 0) {
            res.json({ success: false, data: {} });
        }
        else {
            res.json({ success: true, data: result });
        }
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "Something went wrong" });
        }
    }
};
exports.updateTopic = updateTopic;
const deleteTopic = async (req, res) => {
    try {
        const { topic_id } = req.params;
        const result = await topicModel_1.TopicModel.deleteOne({ _id: topic_id });
        if (result.deletedCount === 0) {
            res.json({ success: false, data: {} });
        }
        else {
            res.json({ success: true, data: result });
        }
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ success: false, message: error.message });
        }
        else {
            res.status(500).json({ success: false, message: "Something went wrong" });
        }
    }
};
exports.deleteTopic = deleteTopic;
