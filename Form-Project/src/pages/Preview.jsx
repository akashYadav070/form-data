import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import FormPreview from "../components/preview/FormPreview";
import toast from "react-hot-toast";
import Loader from "../components/common/Loader";

function Preview() {
  const { id } = useParams();

  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchForm = async () => {
    try {
      const res = await API.get(`/forms/${id}`);
      setForm(res.data.data);
    } catch (error) {
      console.log("Preview Error:", error);
      toast.error("Form not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForm();
  }, [id]);

 if (loading) return <Loader />;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Form Preview</h1>
          <p>This is how users will see your form.</p>
        </div>

        <Link to="/" className="primary-btn">
          Back
        </Link>
      </div>

      <FormPreview form={form} />
    </div>
  );
}

export default Preview;