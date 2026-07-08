import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../services/api";
import ConfirmModal from "../components/common/ConfirmModal";

function Dashboard() {
  const [forms, setForms] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedForm, setSelectedForm] = useState(null);

  const fetchForms = async () => {
    try {
      const res = await API.get("/forms");
      setForms(res.data.data || []);
    } catch (error) {
      console.log("Fetch Forms Error:", error);
      toast.error("Failed to fetch forms");
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const totalFields = forms.reduce(
    (total, form) => total + (form.fields?.length || 0),
    0
  );

  const latestForm = forms[0]?.title || "No form yet";

  const filteredForms = forms.filter((form) =>
    form.title.toLowerCase().includes(search.toLowerCase())
  );

  const openDeleteModal = (form) => {
    setSelectedForm(form);
    setShowModal(true);
  };

  const handleDeleteForm = async () => {
    if (!selectedForm) return;

    try {
      await API.delete(`/forms/${selectedForm._id}`);

      setForms(forms.filter((form) => form._id !== selectedForm._id));
      toast.success("Form deleted successfully");

      setShowModal(false);
      setSelectedForm(null);
    } catch (error) {
      console.log("Delete Form Error:", error);
      toast.error("Delete failed");
    }
  };

  const handleDuplicateForm = async (form) => {
    try {
      await API.post("/forms", {
        title: `${form.title} Copy`,
        description: form.description,
        fields: form.fields,
        styles: form.styles,
      });

      toast.success("Form duplicated successfully");
      fetchForms();
    } catch (error) {
      console.log("Duplicate Form Error:", error);
      toast.error("Duplicate failed");
    }
  };

  return (
    <>
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div>
            <h1>No-Code Form Builder</h1>
            <p>Create, customize and manage dynamic forms easily.</p>
          </div>

          <Link to="/create-form" className="primary-btn">
            + Create Form
          </Link>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Forms</h3>
            <p>{forms.length}</p>
          </div>

          <div className="stat-card">
            <h3>Total Fields</h3>
            <p>{totalFields}</p>
          </div>

          <div className="stat-card">
            <h3>Latest Form</h3>
            <p className="small-stat">{latestForm}</p>
          </div>
        </div>

        <div className="recent-section">
          <div className="dashboard-header">
            <div>
              <h2>All Forms</h2>
              <p>Manage, edit, duplicate and delete your forms.</p>
            </div>

            <input
              className="form-input search-input"
              placeholder="Search form..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {filteredForms.length === 0 ? (
            <p>No forms found.</p>
          ) : (
            <div className="form-list">
              {filteredForms.map((form) => (
                <div className="form-card" key={form._id}>
                  <div>
                    <h3>{form.title}</h3>
                    <p>{form.description || "No description"}</p>
                    <small>Fields: {form.fields?.length || 0}</small>
                  </div>

                  <div className="card-actions">
                    <Link to={`/edit-form/${form._id}`}>Edit</Link>
                    <Link to={`/preview/${form._id}`}>Preview</Link>
                    <Link to={`/form/${form._id}`}>Open</Link>
                    <Link to={`/responses/${form._id}`}>Responses</Link>

                    <button
                      type="button"
                      onClick={() => handleDuplicateForm(form)}
                    >
                      Duplicate
                    </button>

                    <button
                      type="button"
                      className="danger-link"
                      onClick={() => openDeleteModal(form)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <ConfirmModal
          title="Delete Form"
          message="Are you sure you want to delete this form?"
          onCancel={() => {
            setShowModal(false);
            setSelectedForm(null);
          }}
          onConfirm={handleDeleteForm}
        />
      )}
    </>
  );
}

export default Dashboard;