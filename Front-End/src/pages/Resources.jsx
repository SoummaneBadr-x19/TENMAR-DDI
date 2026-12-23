import React, { useEffect, useState } from "react";
import axios from "axios";
import Table from "../components/ui/Table";

const API_URL = "http://localhost:5163/api/resources";

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [selectedResource, setSelectedResource] = useState(null);
  const [isAddMode, setIsAddMode] = useState(false);

  const columns = ["Nom", "Fonction", "Email", "Actif"];

  const fetchResources = async () => {
    try {
      const res = await axios.get(API_URL);
      setResources(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleOpenAdd = () => {
    setIsAddMode(true);
    setSelectedResource({ nom: "", fonction: "", email: "", actif: true });
  };

  const handleEdit = (item) => {
    setIsAddMode(false);
    setSelectedResource({ ...item });
  };

  const handleDelete = async (id) => {
    if (!id) {
      alert("Erreur: ID introuvable");
      return;
    }

    if (window.confirm("Voulez-vous vraiment supprimer cette ressource ?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setResources(resources.filter((r) => r.id !== id));
      } catch (err) {
        console.error("Delete error:", err);
        alert("Erreur lors de la suppression");
      }
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (isAddMode) {
        const res = await axios.post(API_URL, selectedResource);
        setResources([...resources, res.data]);
      } else {
        await axios.put(`${API_URL}/${selectedResource.id}`, selectedResource);
        setResources(
          resources.map((r) =>
            r.id === selectedResource.id ? selectedResource : r
          )
        );
      }
      setSelectedResource(null);
    } catch (err) {
      console.error("Operation failed:", err.response);
      alert("Erreur: Check le backend (405 or 400)");
    }
  };

  return (
    <div className="container-fluid mt-4 px-4 bg-white text-dark">
      {/* Header section */}
      <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded shadow-sm">
        <div>
          <h2 className="text-primary mb-0 fw-bold">🚀 Gestion de resources</h2>
        </div>
        <button
          className="btn btn-primary px-4 shadow-sm fw-bold"
          onClick={handleOpenAdd}
        >
          <i className="bi bi-plus-lg me-2"></i> Add New Resource
        </button>
      </div>

      {/* Table Section - Removed Dark Classes */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive rounded">
            <table className="table table-hover align-middle mb-0 bg-white">
              <thead className="table-light">
                <tr>
                  {columns.map((col, index) => (
                    <th key={index} className="px-4 py-3 text-dark fw-bold border-0">
                      {col}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-dark fw-bold border-0 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {resources.length > 0 ? (
                  resources.map((res) => (
                    <tr key={res.id}>
                      <td className="px-4 py-3">{res.nom}</td>
                      <td className="px-4 py-3 text-secondary">{res.fonction}</td>
                      <td className="px-4 py-3 text-secondary">{res.email}</td>
                      <td className="px-4 py-3">
                        {res.actif ? (
                          <span className="badge bg-success px-3">Oui</span>
                        ) : (
                          <span className="badge bg-danger px-3">Non</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-end">
                        <button
                          className="btn btn-warning btn-sm fw-bold me-2"
                          onClick={() => handleEdit(res)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm fw-bold"
                          onClick={() => handleDelete(res.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-muted">
                      Aucune ressource trouvée
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* --- MODAL DESIGN --- */}
      {selectedResource && (
        <>
          <div className="modal-backdrop fade show"></div>
          <div
            className="modal d-block animate__animated animate__fadeInDown"
            tabIndex="-1"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <div
                  className={`modal-header ${
                    isAddMode ? "bg-primary" : "bg-warning"
                  } text-white`}
                >
                  <h5 className="modal-title fw-bold">
                    {isAddMode ? "✨ Ajouter une Ressource" : "📝 Modifier la Ressource"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => setSelectedResource(null)}
                  ></button>
                </div>

                <form onSubmit={handleSave}>
                  <div className="modal-body p-4 text-dark">
                    <div className="mb-3">
                      <label className="form-label fw-bold">Nom Complet</label>
                      <input
                        type="text"
                        className="form-control form-control-lg bg-light"
                        placeholder="Ex: Ahmed Alami"
                        value={selectedResource.nom || ""}
                        onChange={(e) =>
                          setSelectedResource({
                            ...selectedResource,
                            nom: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-bold">Fonction</label>
                      <input
                        type="text"
                        className="form-control form-control-lg bg-light"
                        placeholder="Ex: Développeur Fullstack"
                        value={selectedResource.fonction || ""}
                        onChange={(e) =>
                          setSelectedResource({
                            ...selectedResource,
                            fonction: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-bold">Email Professionnel</label>
                      <input
                        type="email"
                        className="form-control form-control-lg bg-light"
                        placeholder="nom@entreprise.com"
                        value={selectedResource.email || ""}
                        onChange={(e) =>
                          setSelectedResource({
                            ...selectedResource,
                            email: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div className="form-check form-switch mt-4">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="statusSwitch"
                        checked={selectedResource.actif || false}
                        onChange={(e) =>
                          setSelectedResource({
                            ...selectedResource,
                            actif: e.target.checked,
                          })
                        }
                      />
                      <label className="form-check-label fw-bold" htmlFor="statusSwitch">
                        Statut de la ressource (Actif / Inactif)
                      </label>
                    </div>
                  </div>

                  <div className="modal-footer bg-light border-0">
                    <button
                      type="button"
                      className="btn btn-outline-secondary px-4"
                      onClick={() => setSelectedResource(null)}
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className={`btn ${
                        isAddMode ? "btn-primary" : "btn-warning"
                      } px-5 fw-bold shadow-sm`}
                    >
                      {isAddMode ? "Créer" : "Sauvegarder"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}