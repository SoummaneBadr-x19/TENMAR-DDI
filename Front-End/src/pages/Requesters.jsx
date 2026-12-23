import { useState, useEffect } from "react";
import API from "../api/api";
import axios from 'axios';
// import Table from "../ui/Table";
export default function Requesters() {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  // State bach n-controler l-affichages dyal l-form
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    Id: "", // Zdna l-ID hna bach t-dakhalha rasek
    NomComplet: "",
    Service: "",
    Fonction: "",
    Email: "",
    Telephone: "",
    Actif: true,
    Note: "",
    UserId: null 
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await API.get("/requesters");
      setData(res.data);
    } catch (err) {
      setError("error de chargement de data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const validate = () => {
    // T-akked b-li l-ID machi khawi
    if (!form.Id.toString().trim()) {
        setError("L'ID important!");
        return false;
    }
    if (!form.NomComplet.trim() || !form.Email.trim()) {
      setError("Nom complet et Email important");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.Email)) {
      setError("Email format incorrect");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await API.post("/requesters", form);
      setData([...data, res.data]);

      // Reset l-form o khbi l-form fach n-saliw
      setForm({
        Id: "",
        NomComplet: "",
        Service: "",
        Fonction: "",
        Email: "",
        Telephone: "",
        Actif: true,
        Note: "",
        UserId: null
      });
      setShowForm(false);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Erreur de enregistrement voir l-Backend ou SQL Server.");
    }
  };

// const handleDelete = async (id) => {
//   if (window.confirm("Supprimer?")) {
//     try {
//       await axios.delete(`http://localhost:5163/api/requesters/${id}`);
//       // Kant-checki l-id sghira w l-kbira bach l-filter i-khdem
//       setData(data.filter(r => (r.id || r.Id) !== id));
//     } catch (err) {
//       console.error(err);
//       alert("Erreur de delete.");
//     }
//   }
// };
const handleDelete = async (id) => {
  if (window.confirm("Supprimer?")) {
    try {
      // Stahmel API.delete f blasset axios.delete
      await API.delete(`/requesters/${id}`); 
      
      // Update l-state
      setData(data.filter(r => (r.id || r.Id) !== id));
    } catch (err) {
      console.error(err);
      alert("Erreur de delete.");
    }
  }
};

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>👤 Gestion des Requesters</h2>
        {/* Button bach t-affichi l-form */}
        <button 
            className={`btn ${showForm ? "btn-secondary" : "btn-success"}`} 
            onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Annuler" : "➕ Ajouter Requester"}
        </button>
      </div>
      
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Affichage conditionnel dyal l-form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="card p-4 mb-4 shadow-sm border-primary">
          <h5 className="mb-3">Nouveau Requester</h5>
          <div className="row g-3">
            <div className="col-md-2">
              <label className="form-label">ID</label>
              <input 
                className="form-control" 
                placeholder="ID" 
                value={form.Id} 
                onChange={e => setForm({...form, Id: e.target.value})} 
              />
            </div>
            <div className="col-md-5">
              <label className="form-label">Nom Complet</label>
              <input className="form-control" placeholder="Nom complet" value={form.NomComplet} onChange={e => setForm({...form, NomComplet: e.target.value})} />
            </div>
            <div className="col-md-5">
              <label className="form-label">Email</label>
              <input className="form-control" placeholder="Email" type="email" value={form.Email} onChange={e => setForm({...form, Email: e.target.value})} />
            </div>
            <div className="col-md-4">
              <label className="form-label">Service</label>
              <input className="form-control" placeholder="Service" value={form.Service} onChange={e => setForm({...form, Service: e.target.value})} />
            </div>
            <div className="col-md-4">
              <label className="form-label">Fonction</label>
              <input className="form-control" placeholder="Fonction" value={form.Fonction} onChange={e => setForm({...form, Fonction: e.target.value})} />
            </div>
            <div className="col-md-4">
              <label className="form-label">Téléphone</label>
              <input className="form-control" placeholder="Téléphone" value={form.Telephone} onChange={e => setForm({...form, Telephone: e.target.value})} />
            </div>
            <div className="col-12">
              <label className="form-label">Note</label>
              <textarea className="form-control" rows="2" placeholder="Note" value={form.Note} onChange={e => setForm({...form, Note: e.target.value})} />
            </div>
            <div className="col-12">
              <div className="form-check form-switch mt-2">
                <input className="form-check-input" type="checkbox" checked={form.Actif} onChange={e => setForm({...form, Actif: e.target.checked})} />
                <label className="form-check-label">Compte Actif</label>
              </div>
            </div>
            <div className="col-12 mt-3">
              <button className="btn btn-primary w-100 py-2">Enregistrer</button>
            </div>
          </div>
        </form>
      )}

      {loading ? <p className="text-center">Chargement...</p> : (
        <div className="table-responsive">
          <table className="table table-hover table-bordered mt-3">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map(r => (
                <tr key={r.Id || r.id}>
                  <td><strong>{r.Id || r.id}</strong></td>
                  <td>{r.NomComplet || r.nomComplet}</td>
                  <td>{r.Email || r.email}</td>
                  <td>{(r.Actif || r.actif) ? "✅" : "❌"}</td>
                  <td>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(r.Id || r.id)}>
                      <i className="bi bi-trash"></i> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}