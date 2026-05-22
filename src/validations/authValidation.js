const { z } = require("zod");
const User = require("../models/user/user.model");

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const registerSchema = z.object({
    body: z.object({
        username: z.string({ required_error: 'UserName is required.' })
            .min(3, 'Name must be at least 3 characters')
            .max(30, 'Name cannot exceed 30 characters')
            .trim()
            .toLowerCase(),

        email: z.string({ required_error: "Email is required." })
            .email('Invalid email address format')
            .trim()
            .toLowerCase(),

        password: z
            .string({ required_error: 'Password is required.' })
            .min(8, 'Password must be at least 8 characters')
            .max(30, 'Password cannot exceed 30 characters')
            .regex(
                passwordRegex,
                'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
            ),

        phone: z.string({ required_error: 'Phone number is required.' })
            .min(10, 'Phone number must be at least 10 characters')
            .max(10, 'Phone number cannot exceed 10 characters')
            .trim(),

    }).strict(),
});


const loginSchema = z.object({
    body: z.object({
        email: z
            .string({ required_error: 'Email is required' })
            .trim()
            .email('Invalid email address format')
            .toLowerCase(),

        password: z
            .string({ required_error: 'Password is required.' })
            .min(8, 'Password must be at least 8 characters')
            .max(30, 'Password cannot exceed 30 characters')
            .regex(
                passwordRegex,
                'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
            ),
    }).strict(),
});


module.exports = {
    registerSchema,
    loginSchema,
};