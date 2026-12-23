import { useState, useEffect } from "react";
// Assure-toi que ces noms correspondent à ton fichier api.js
import { getTasks, createTask, deleteTask, getProjects, getResources } from "../api/api";

export default function Tasks() {
    const [data, setData] = useState([]);
    const [projects, setProjects] = useState([]);
    const [resources, setResources] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);

    const initialFormState = {
        Id: "",
        ProjectId: "",
        ResourceId: "",
        Titre: "",
        Description: "",
        DateDebutPrevue: "",
        DateFinPrevue: "",
        DateDebutReelle: "",
        DateFinReelle: "",
        ChargePrevue: 0,
        ChargeRealisee: 0,
        Avancement: 0,
        Statut: "En cours"
    };

    const [form, setForm] = useState(initialFormState);

    const loadData = async () => {
        setLoading(true);
        try {
            const [tasksRes, projectsRes, resourcesRes] = await Promise.all([
                getTasks(),
                getProjects(),
                getResources()
            ]);

            setData(tasksRes.data);
            setProjects(projectsRes.data);
            setResources(resourcesRes.data);
        } catch (err) {
            console.error(err);
            setError("Erreur lors du chargement des données.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const cleanDate = (d) => (d && d.trim() !== "" ? d : null);

        // On prépare les données SANS l'ID pour que le backend l'auto-génère
        const taskData = {
            ProjectId: form.ProjectId ? parseInt(form.ProjectId) : null,
            ResourceId: form.ResourceId ? parseInt(form.ResourceId) : null,
            Titre: form.Titre,
            Description: form.Description || "",
            DateDebutPrevue: cleanDate(form.DateDebutPrevue),
            DateFinPrevue: cleanDate(form.DateFinPrevue),
            DateDebutReelle: cleanDate(form.DateDebutReelle),
            DateFinReelle: cleanDate(form.DateFinReelle),
            ChargePrevue: parseFloat(form.ChargePrevue) || 0,
            ChargeRealisee: parseFloat(form.ChargeRealisee) || 0,
            Avancement: parseInt(form.Avancement) || 0,
            Statut: form.Statut
        };

        try {
            const res = await createTask(taskData);
            setData([...data, res.data]);
            setForm(initialFormState);
            setShowForm(false);
            alert("Tâche ajoutée avec succès !");
            loadData(); // Recharger pour être sûr d'avoir l'ID généré par la DB
        } catch (err) {
            console.error(err.response?.data);
            setError("Échec de l'ajout : vérifiez les relations ou les données.");
        }
    };

    return (
        <div className="container mt-4 pb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-primary">📋 Gestion des Tasks</h2>
                <button className="btn btn-primary shadow-sm" onClick={() => setShowForm(!showForm)}>
                    {showForm ? "Fermer" : "➕ Ajouter une Task"}
                </button>
            </div>

            {error && <div className="alert alert-danger shadow-sm">{error}</div>}

            {loading && (
                <div className="text-center my-3">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Chargement...</span>
                    </div>
                </div>
            )}

            {showForm && (
                <form onSubmit={handleSubmit} className="card p-4 shadow-sm border-0 bg-light">
                    <div className="row g-3">
                        <div className="col-md-2">
                            <label className="form-label fw-semibold">ID Task</label>
                            <input
                                type="text"
                                className="form-control"
                                value="Auto-généré"
                                readOnly
                                disabled
                            />
                        </div>

                        <div className="col-md-5">
                            <label className="form-label fw-semibold">Projet</label>
                            <select
                                className="form-select border-primary"
                                value={form.ProjectId}
                                onChange={(e) => setForm({ ...form, ProjectId: e.target.value })}
                                required
                            >
                                <option value="">-- Choisir Projet --</option>
                                {projects.map((p) => (
                                    <option key={p.id || p.Id} value={p.id || p.Id}>
                                        {p.nomProjet || p.nom || p.titre || `Projet ${p.id}`}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-5">
                            <label className="form-label fw-semibold">Ressource</label>
                            <select
                                className="form-select border-primary"
                                value={form.ResourceId}
                                onChange={(e) => setForm({ ...form, ResourceId: e.target.value })}
                                required
                            >
                                <option value="">-- Choisir Ressource --</option>
                                {resources.map((r) => (
                                    <option key={r.id || r.Id} value={r.id || r.Id}>
        {/* Ici, on utilise r.Nom car c'est ce qui est défini dans Resources.jsx */}
        {r.Nom || `Resource ${r.id || r.Id}`}
    </option>
                                ))}
                            </select>
                        </div>

                        <div className="col-md-8">
                            <label className="form-label fw-semibold">Titre de la Task</label>
                            <input
                                type="text"
                                className="form-control"
                                value={form.Titre}
                                onChange={(e) => setForm({ ...form, Titre: e.target.value })}
                                required
                            />
                        </div>

                        <div className="col-md-4">
                            <label className="form-label fw-semibold">Statut</label>
                            <select
                                className="form-select"
                                value={form.Statut}
                                onChange={(e) => setForm({ ...form, Statut: e.target.value })}
                            >
                                <option value="En cours">En cours</option>
                                <option value="Terminé">Terminé</option>
                                <option value="Bloqué">Bloqué</option>
                            </select>
                        </div>

                        <div className="col-12">
                            <label className="form-label fw-semibold">Description</label>
                            <textarea
                                className="form-control"
                                rows="2"
                                value={form.Description}
                                onChange={(e) => setForm({ ...form, Description: e.target.value })}
                            />
                        </div>

                        <div className="col-md-3">
                            <label className="form-label">Début Prévue</label>
                            <input type="date" className="form-control" value={form.DateDebutPrevue} onChange={(e) => setForm({ ...form, DateDebutPrevue: e.target.value })} />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Fin Prévue</label>
                            <input type="date" className="form-control" value={form.DateFinPrevue} onChange={(e) => setForm({ ...form, DateFinPrevue: e.target.value })} />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Début Réelle</label>
                            <input type="date" className="form-control" value={form.DateDebutReelle} onChange={(e) => setForm({ ...form, DateDebutReelle: e.target.value })} />
                        </div>
                        <div className="col-md-3">
                            <label className="form-label">Fin Réelle</label>
                            <input type="date" className="form-control" value={form.DateFinReelle} onChange={(e) => setForm({ ...form, DateFinReelle: e.target.value })} />
                        </div>

                        <div className="col-md-4">
                            <label className="form-label">Charge Prévue</label>
                            <input type="number" step="0.1" className="form-control" value={form.ChargePrevue} onChange={(e) => setForm({ ...form, ChargePrevue: e.target.value })} />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">Charge Réalisée</label>
                            <input type="number" step="0.1" className="form-control" value={form.ChargeRealisee} onChange={(e) => setForm({ ...form, ChargeRealisee: e.target.value })} />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label">Avancement (%)</label>
                            <input type="number" className="form-control" value={form.Avancement} onChange={(e) => setForm({ ...form, Avancement: e.target.value })} />
                        </div>

                        <div className="col-12 mt-4">
                            <button type="submit" className="btn btn-success w-100 py-2 fw-bold shadow-sm">💾 Enregistrer la Task</button>
                        </div>
                    </div>
                </form>
            )}

            <div className="table-responsive shadow-sm rounded mt-4">
                <table className="table table-white table-hover align-middle mb-0">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Titre</th>
                            <th>Projet</th>
                            <th>Avancement</th>
                            <th>Statut</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.length > 0 ? (
                            data.map((t) => (
                                <tr key={t.id || t.Id}>
                                    <td className="fw-bold">{t.id || t.Id}</td>
                                    <td>{t.titre || t.Titre}</td>
                                    <td><span className="badge bg-secondary">{t.projectId || t.ProjectId}</span></td>
                                    <td>
                                        <div className="progress" style={{ height: "10px" }}>
                                            <div className="progress-bar bg-success" role="progressbar" style={{ width: `${t.avancement || t.Avancement}%` }}></div>
                                        </div>
                                        <small>{t.avancement || t.Avancement}%</small>
                                    </td>
                                    <td>
                                        <span className={`badge ${t.statut === "Terminé" ? "bg-success" : "bg-info text-dark"}`}>
                                            {t.statut || t.Statut}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <button className="btn btn-outline-danger btn-sm" onClick={() => {
                                            if (window.confirm("Voulez-vous vraiment supprimer cette task ?")) {
                                                deleteTask(t.id || t.Id).then(() => loadData());
                                            }
                                        }}>🗑️ Supprimer</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center py-4 text-muted">Aucune tâche trouvée.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}