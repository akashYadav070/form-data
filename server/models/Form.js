import mongoose from "mongoose";

const fieldSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      required: true,
      enum: ["text", "email", "number", "textarea", "dropdown", "radio", "checkbox", "date"],
    },

    placeholder: {
      type: String,
      default: "",
    },

    required: {
      type: Boolean,
      default: false,
    },

    options: {
      type: [String],
      default: [],
    },
  },
  { _id: false }
);

const formSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    fields: [fieldSchema],

    styles: {
      color: {
        type: String,
        default: "#2563eb",
      },

      font: {
        type: String,
        default: "Arial",
      },

      alignment: {
        type: String,
        enum: ["left", "center", "right"],
        default: "left",
      },
    },
  },
  {
    timestamps: true,
  }
);

const Form = mongoose.model("Form", formSchema);

export default Form;