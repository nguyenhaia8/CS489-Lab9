"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TopicModel = void 0;
const mongoose_1 = require("mongoose");
const topicSchema = new mongoose_1.Schema({
    name: { type: String, require: true, unique: true },
    description: { type: String },
}, { timestamps: true });
exports.TopicModel = (0, mongoose_1.model)("topic", topicSchema);
