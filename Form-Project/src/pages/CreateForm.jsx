import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import FormBuilder from "../components/FormBuilder/FormBuilder";
import toast from "react-hot-toast";

function CreateForm() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState([]);

  const [styles, setStyles] = useState({
    color: "#2563eb",
    font: "Arial",
    alignment: "left",
  });

  const handleSaveForm = async () => {
    try {
      if (!title.trim()) {
        toast.error("Form title is required");
        return;
      }

      await API.post("/forms", {
        title,
        description,
        fields,
        styles, // ✅ Hardcoded object hata diya
      });

      toast.success("Form created successfully");
      navigate("/");
    } catch (error) {
      console.log("Create Form Error:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Create Form</h1>
          <p>Build your no-code dynamic form.</p>
        </div>

        <Link to="/" className="primary-btn">
          Back
        </Link>
      </div>

      <FormBuilder
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        fields={fields}
        setFields={setFields}
        styles={styles}          
        setStyles={setStyles}    
        onSave={handleSaveForm}
        saveButtonText="Save Form"
      />
    </div>
  );
}

export default CreateForm;