import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API from "../services/api";
import FormBuilder from "../components/FormBuilder/FormBuilder";
import toast from "react-hot-toast";
import Loader from "../components/common/Loader";

function EditForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);

  const [styles, setStyles] = useState({
    color: "#2563eb",
    font: "Arial",
    alignment: "left",
  });

  const fetchForm = async () => {
    try {
      const res = await API.get(`/forms/${id}`);
      const form = res.data.data;

      setTitle(form.title || "");
      setDescription(form.description || "");
      setFields(form.fields || []);
      setStyles(
        form.styles || {
          color: "#2563eb",
          font: "Arial",
          alignment: "left",
        }
      );
    } catch (error) {
      console.log("Fetch Form Error:", error);
      toast.error("Form not found");
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForm();
  }, [id]);

  const handleUpdateForm = async () => {
    try {
      if (!title.trim()) {
        toast.error("Form title is required");
        return;
      }

      await API.put(`/forms/${id}`, {
        title,
        description,
        fields,
        styles,
      });

      toast.success("Form updated successfully");
      navigate("/");
    } catch (error) {
      console.log("Update Form Error:", error);
      toast.error("Something went wrong");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Edit Form</h1>
          <p>Update your no-code dynamic form.</p>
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
        onSave={handleUpdateForm}
        saveButtonText="Update Form"
      />
    </div>
  );
}

export default EditForm;