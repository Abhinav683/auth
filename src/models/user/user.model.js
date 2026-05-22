const mongoose = require("mongoose");
const {USER_ROLES, ACCOUNT_STATUS} = require("../../constants/userRole");
const { v4: uuid } = require("uuid");

const userSchema = new mongoose.Schema(
    {
        id: {
            type: String,
            default: uuid,
            unique: true,
        },

        username: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            minlength: 3,
            maxlength: 30,
        },
        phone:{
            type: String,
            required: true,
            unique: true,
            minlength: 10,
            maxlength: 10,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
            minlength: 8,
            select: false,
        },

        bio: {
            type: String,
            default: "",
        },


        isVerified: {
            type: Boolean,
            default: false,
        },

        accountStatus: {
             type: String,
            enum:Object.values(ACCOUNT_STATUS),
            default: ACCOUNT_STATUS.PENDING,
        },

        dob: {
            type: Date,
        },

        lastLogin: {
            type: Date,
            default: Date.now,
        },


        role: {
            type: String,
            enum:Object.values(USER_ROLES),
            default: USER_ROLES.USER,
        },

        address: {
            country: String,
            state: String,
            city: String,
            zipCode: Number,
        },

    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;