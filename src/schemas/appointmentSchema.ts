import * as yup from "yup";

export const appointmentSchema = yup.object({
  address: yup.string().required("Address is required"),

  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[+]?[\d\s()-]+$/, "Enter a valid phone number"),

  childAge: yup
    .number()
    .typeError("Child's age must be a number")
    .required("Child's age is required")
    .integer("Age must be a whole number")
    .min(1, "Age must be at least 1")
    .max(18, "Age must be at most 18"),

  meetingTime: yup.string().required("Meeting time is required"),

  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),

  parentName: yup.string().required("Name is required"),

  comment: yup.string().required("Comment is required"),
});

export type AppointmentFormData = yup.InferType<typeof appointmentSchema>;
