"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHistoryAnswer = exports.generateAnswer = void 0;
const openaiService_1 = require("../services/openaiService");
const answerModel_1 = require("../models/answerModel");
const generateAnswer = async (req, res) => {
    try {
        const { topic, question, userAnswer } = req.body;
        const user = req.user;
        const params = {
            topic,
            question,
            userAnswer,
        };
        const evaluate = await (0, openaiService_1.evaluateAnswer)(params);
        const result = await answerModel_1.AnswerModel.create({
            score: evaluate.score,
            topic: topic,
            question: question,
            userId: user?._id,
            originalText: userAnswer,
            aiFeedBack: evaluate.feedback,
            sampleAnswer: evaluate.sampleAnswer,
        });
        if (result) {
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
exports.generateAnswer = generateAnswer;
const getHistoryAnswer = async (req, res) => {
    try {
        const user = req.user;
        const result = await answerModel_1.AnswerModel.find({
            userId: user?._id,
        });
        if (result) {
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
exports.getHistoryAnswer = getHistoryAnswer;
