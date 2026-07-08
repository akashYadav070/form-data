import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import Loader from "../components/common/Loader";

function FillForm() {
  const { id } = useParams();

  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchForm = async () => {
    try {
      const res = await API.get(`/forms/${id}`);
      setForm(res.data.data);
    } catch (error) {
      console.log("Fetch Form Error:", error);
      toast.error("Form not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForm();
  }, [id]);

  const handleChange = (field, value) => {
    setAnswers({
      ...answers,
      [field.label]: value,
    });
  };

  const handleCheckboxChange = (field, option) => {
    const currentValues = answers[field.label] || [];

    if (currentValues.includes(option)) {
      setAnswers({
        ...answers,
        [field.label]: currentValues.filter((item) => item !== option),
      });
    } else {
      setAnswers({
        ...answers,
        [field.label]: [...currentValues, option],
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedAnswers = form.fields.map((field, index) => ({
      fieldId: `${index}`,
      label: field.label,
      value: answers[field.label] || "",
    }));

    try {
      await API.post("/responses", {
        formId: id,
        answers: formattedAnswers,
      });

      toast.success("Form submitted successfully");
      setAnswers({});
    } catch (error) {
      console.log("Submit Response Error:", error);
      toast.error("Something went wrong");
    }
  };

  if (loading) return <Loader />;
  if (!form) return <h2 className="dashboard-page">Form not found</h2>;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>{form.title}</h1>
          <p>{form.description}</p>
        </div>

        <Link to="/" className="primary-btn">
          Back
        </Link>
      </div>

      <form className="recent-section" onSubmit={handleSubmit}>
        {form.fields.map((field, index) => (
          <div key={index} className="fill-field">
            <label>
              {field.label}
              {field.required && <span style={{ color: "red" }}> *</span>}
            </label>

            {field.type === "text" && (
              <input
                className="form-input"
                type="text"
                placeholder={field.placeholder}
                required={field.required}
                value={answers[field.label] || ""}
                onChange={(e) => handleChange(field, e.target.value)}
              />
            )}

            {field.type === "email" && (
              <input
                className="form-input"
                type="email"
                placeholder={field.placeholder}
                required={field.required}
                value={answers[field.label] || ""}
                onChange={(e) => handleChange(field, e.target.value)}
              />
            )}

            {field.type === "number" && (
              <input
                className="form-input"
                type="number"
                placeholder={field.placeholder}
                required={field.required}
                value={answers[field.label] || ""}
                onChange={(e) => handleChange(field, e.target.value)}
              />
            )}

            {field.type === "date" && (
              <input
                className="form-input"
                type="date"
                required={field.required}
                value={answers[field.label] || ""}
                onChange={(e) => handleChange(field, e.target.value)}
              />
            )}

            {field.type === "textarea" && (
              <textarea
                className="form-input"
                placeholder={field.placeholder}
                required={field.required}
                value={answers[field.label] || ""}
                onChange={(e) => handleChange(field, e.target.value)}
              />
            )}

            {field.type === "dropdown" && (
              <select
                className="form-input"
                required={field.required}
                value={answers[field.label] || ""}
                onChange={(e) => handleChange(field, e.target.value)}
              >
                <option value="">Select option</option>
                {field.options.map((option, i) => (
                  <option key={i} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}

            {field.type === "radio" &&
              field.options.map((option, i) => (
                <label key={i} className="option-label">
                  <input
                    type="radio"
                    name={field.label}
                    value={option}
                    required={field.required}
                    checked={answers[field.label] === option}
                    onChange={(e) => handleChange(field, e.target.value)}
                  />
                  {option}
                </label>
              ))}

            {field.type === "checkbox" &&
              field.options.map((option, i) => (
                <label key={i} className="option-label">
                  <input
                    type="checkbox"
                    value={option}
                    checked={(answers[field.label] || []).includes(option)}
                    onChange={() => handleCheckboxChange(field, option)}
                  />
                  {option}
                </label>
              ))}
          </div>
        ))}

        <button className="primary-btn" type="submit">
          Submit Form
        </button>
      </form>
    </div>
  );
}

export default FillForm;