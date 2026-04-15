"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnswerModel = void 0;
const mongoose_1 = require("mongoose");
const answerSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, require: true },
    topic: { type: String },
    question: { type: String },
    originalText: { type: String, require: true },
    aiFeedBack: { type: String, require: true },
    sampleAnswer: { type: String, require: true },
    score: Number,
}, { timestamps: true });
exports.AnswerModel = (0, mongoose_1.model)("answer", answerSchema);
