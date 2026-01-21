import * as yup from "yup";

export const propertySchema = yup.object({
  title: yup
    .string()
    .required("Property title is required")
    .min(3, "Title must be at least 3 characters")
    .max(200, "Title must be less than 200 characters"),
  location: yup
    .string()
    .required("Location is required")
    .min(3, "Location must be at least 3 characters")
    .max(200, "Location must be less than 200 characters"),
  image: yup
    .string()
    .required("Image URL is required")
    .url("Please enter a valid URL"),
  crypto: yup
    .string()
    .required("Cryptocurrency type is required")
    .oneOf(["BTC", "ETH"], "Cryptocurrency must be either BTC or ETH"),
  cryptoPrice: yup
    .number()
    .typeError("Crypto price must be a number")
    .required("Crypto price is required")
    .positive("Crypto price must be positive")
    .min(0.01, "Crypto price must be at least 0.01")
    .transform((_value, originalValue) => {
      // Handle empty string or invalid input
      if (originalValue === "" || originalValue == null) {
        return undefined;
      }
      const num = typeof originalValue === "string" ? parseFloat(originalValue) : originalValue;
      return isNaN(num) ? undefined : num;
    }),
  description: yup
    .string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description must be less than 2000 characters"),
});

export type PropertyFormData = yup.InferType<typeof propertySchema>;
