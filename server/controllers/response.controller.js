import Response from "../models/Response.js";
import Form from "../models/Form.js";

// Submit Form Response
export const submitResponse = async (req, res) => {
  try {
    const { formId, answers } = req.body;

    const form = await Form.findById(formId);

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    const response = await Response.create({
      formId,
      answers,
    });

    res.status(201).json({
      success: true,
      message: "Response submitted successfully",
      data: response,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Responses By Form ID
export const getResponsesByFormId = async (req, res) => {
  try {
    const responses = await Response.find({
      formId: req.params.formId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: responses.length,
      data: responses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Single Response
export const deleteResponse = async (req, res) => {
  try {
    const response = await Response.findByIdAndDelete(req.params.id);

    if (!response) {
      return res.status(404).json({
        success: false,
        message: "Response not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Response deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};