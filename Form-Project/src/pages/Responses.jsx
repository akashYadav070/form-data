import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import exportCSV from "../utils/exportCSV";
import API from "../services/api";
import toast from "react-hot-toast";
import Loader from "../components/common/Loader";
import ConfirmModal from "../components/common/ConfirmModal";

function Responses() {
  const { id } = useParams();

  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedResponse, setSelectedResponse] = useState(null);

  const fetchResponses = async () => {
    try {
      const res = await API.get(`/responses/${id}`);
      setResponses(res.data.data || []);
    } catch (error) {
      console.log("Fetch Responses Error:", error);
      toast.error("Responses fetch failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResponses();
  }, [id]);

  const openDeleteModal = (response) => {
    setSelectedResponse(response);
    setShowModal(true);
  };

  const handleDelete = async () => {
    if (!selectedResponse) return;

    try {
      await API.delete(`/responses/${selectedResponse._id}`);

      setResponses(
        responses.filter((item) => item._id !== selectedResponse._id)
      );

      toast.success("Response deleted");
      setShowModal(false);
      setSelectedResponse(null);
    } catch (error) {
      console.log("Delete Response Error:", error);
      toast.error("Delete failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div>
            <h1>Form Responses</h1>
            <p>Total Responses: {responses.length}</p>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              className="primary-btn"
              type="button"
              onClick={() => exportCSV(responses)}
            >
              Download CSV
            </button>

            <Link to="/" className="primary-btn">
              Back
            </Link>
          </div>
        </div>

        <div className="recent-section">
          {responses.length === 0 ? (
            <p>No responses submitted yet.</p>
          ) : (
            <div className="response-list">
              {responses.map((response, index) => (
                <div className="form-card" key={response._id}>
                  <div>
                    <h3>Response #{index + 1}</h3>

                    {response.answers.map((answer, i) => (
                      <p key={i}>
                        <strong>{answer.label}:</strong>{" "}
                        {Array.isArray(answer.value)
                          ? answer.value.join(", ")
                          : answer.value}
                      </p>
                    ))}
                  </div>

                  <button
                    className="delete-btn"
                    type="button"
                    onClick={() => openDeleteModal(response)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <ConfirmModal
          title="Delete Response"
          message="Are you sure you want to delete this response?"
          onCancel={() => {
            setShowModal(false);
            setSelectedResponse(null);
          }}
          onConfirm={handleDelete}
        />
      )}
    </>
  );
}

export default Responses;