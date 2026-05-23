const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
const { USER_ROLES, ACCOUNT_STATUS } = require("../../constants/userRole");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
            minlength: 3,
            maxlength: 30,
        },
        phone: {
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
            enum: Object.values(ACCOUNT_STATUS),
            default: ACCOUNT_STATUS.PENDING,
        },

        dob: {
            type: Date,
        },

        lastLogin: {
            type: Date,
        },


        role: {
            type: String,
            enum: Object.values(USER_ROLES),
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






userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return 
    }
    this.password = await bcrypt.hash(this.password, 10);

    next();
});

userSchema.methods.isPasswordCorrect = async function (password) {
    console.log(password)
    return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = async function (userId) {
    return jwt.sign(
        { _id:userId},
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY,

        }

    )
}

userSchema.methods.generateRefreshToken = async function (userId) {
    return jwt.sign(
        { _id:userId},
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY,

        }

    )

 
}

const User = mongoose.model("User", userSchema);

module.exports = User;