"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuestionModel = void 0;
const mongoose_1 = require("mongoose");
const questionSchema = new mongoose_1.Schema({
    topicId: { type: mongoose_1.Schema.Types.ObjectId, require: true },
    question: { type: String, require: true },
}, { timestamps: true });
exports.QuestionModel = (0, mongoose_1.model)("question", questionSchema);
