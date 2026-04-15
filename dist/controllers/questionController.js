"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteQuestion = exports.updateQuestion = exports.getQuestionsByTopicId = exports.createQuestion = void 0;
const questionModel_1 = require("../models/questionModel");
const createQuestion = async (req, res) => {
    try {
        const { topicId, question } = req.body;
        const newQuestion = await questionModel_1.QuestionModel.create({
            topicId: topicId,
            question,
        });
        res.status(201).json({
            success: true,
            data: {
                questionId: newQuestion._id,
                topicId: newQuestion.topicId,
                question: newQuestion.question,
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
exports.createQuestion = createQuestion;
const getQuestionsByTopicId = async (req, res) => {
    try {
        const { topicId } = req.params;
        const questions = await questionModel_1.QuestionModel.find({
            topicId: topicId,
        });
        res.json({
            success: true,
            data: questions,
            count: questions.length,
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
exports.getQuestionsByTopicId = getQuestionsByTopicId;
const updateQuestion = async (req, res) => {
    try {
        const { questionId } = req.params;
        const { question } = req.body;
        if (!questionId || !question) {
            return res.status(400).json({
                success: false,
                message: "QuestionId and question are required",
            });
        }
        const updatedQuestion = await questionModel_1.QuestionModel.findByIdAndUpdate(questionId, { question }, { new: true });
        if (!updatedQuestion) {
            return res.status(404).json({
                success: false,
                message: "Question not found",
            });
        }
        res.json({
            success: true,
            data: updatedQuestion,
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
exports.updateQuestion = updateQuestion;
const deleteQuestion = async (req, res) => {
    try {
        const { questionId } = req.params;
        if (!questionId) {
            return res.status(400).json({
                success: false,
                message: "QuestionId is required",
            });
        }
        const deletedQuestion = await questionModel_1.QuestionModel.findByIdAndDelete(questionId);
        if (!deletedQuestion) {
            return res.status(404).json({
                success: false,
                message: "Question not found",
            });
        }
        res.json({
            success: true,
            message: "Question deleted successfully",
            data: {
                questionId: deletedQuestion._id,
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
exports.deleteQuestion = deleteQuestion;
