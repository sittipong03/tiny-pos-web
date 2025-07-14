import { object, string, number, date, ref } from "yup";

const phoneRegex = /^[0-9]{10}$/

const Gender = {
    MALE: 'MALE',
    FEMALE: 'FEMALE',
};

export const registerCustomerSchema = object({
    firstName: string().transform((value) => (value.trim() === "" ? null : value)).notRequired().min(3, "First name must be at least 3 characters"),
    lastName: string().transform((value) => (value.trim() === "" ? null : value)).notRequired().min(3, "Last name must be at least 3 characters"),
    phoneNumber: string().matches(phoneRegex, "Please enter a valid phone number (10 digits)").required(),
    email: string().email('Must be a valid email address').nullable().notRequired(),
    address: string().transform((value) => (value.trim() === "" ? null : value)).notRequired().min(3),
    gender: string().required('Gender is required').oneOf(Object.values(Gender), 'Invalid gender. Must be MALE or FEMALE'),
})

export const registerUserSchema = object({
    firstName: string().min(3, "at least 3 characters").required("First name is required"),
    lastName: string().min(3, "at least 3 characters").required("Last name is required"),
    userName : string().min(4,"Username must be at least 4 characters").required("Username is required"),
    password: string().min(6, "Password must be at least 6 characters").required("Password is required"),
    confirmPassword: string().oneOf([ref("password"), null], "Passwords must match"),
    phoneNumber: string().matches(phoneRegex, "Please enter a valid phone number (10 digits)").required("Phone number is required"),
    startDate: date().typeError("Start date must be a valid date").required("Start date is required"),
    address: string().min(3, "Address must be at least 3 characters").required("Address is required"),
    roleId: number().typeError("Role ID must be a number").required("Role is required"),
    // isActive: boolean().default(true),
})

export const updateUserSchema = object({
    firstName: string().transform((value) => (value.trim() === "" ? null : value)).notRequired().min(3, "at least 3 characters"),
    lastName: string().transform((value) => (value.trim() === "" ? null : value)).notRequired().min(3, "at least 3 characters"),
    phoneNumber: string().matches(phoneRegex, "Please enter a valid phone number (10 digits)").notRequired(),
    userName : string().min(4,"Username must be at least 4 characters").notRequired(),
    password: string().transform((value) => (value.trim() === "" ? null : value)).min(6, "Password must be at least 6 characters").notRequired(),
    confirmPassword: string()
    .transform((value) => (value.trim() === "" ? null : value))
    .oneOf([ref("password"), null], "Passwords must match").notRequired(),
    startDate: date().typeError("Start date must be a valid date").notRequired(),
    address: string().transform((value) => (value.trim() === "" ? null : value)).min(3, "Address must be at least 3 characters").notRequired(),
    roleId: number().typeError("Role ID must be a number").notRequired(),
    // isActive: boolean().default(true),
})