import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import API from "../api/api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function Projects() {
    const [data, setData] = useState([]);
    const [ideas, setIdeas] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null); // Bach n-affichiw les détails
    const [showForm, setShowForm] = useState(false);
    const [allTasks, setAllTasks] = useState([]);
    
    const [isEditing, setIsEditing] = useState(false);
    const [currentId, setCurrentId] = useState(null);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const ideaIdFromUrl = queryParams.get("ideaId");

    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

    useEffect(() => {
        load();
        if (ideaIdFromUrl) {
            setShowForm(true);
            setIsEditing(false);
            setValue("ideaId", ideaIdFromUrl);
            setValue("codeProjet", `PRJ-${Math.floor(100 + Math.random() * 900)}`);
        }
    }, [ideaIdFromUrl, setValue]);

    const load = async () => {
        try {
            const [resProjects, resTasks, resIdeas] = await Promise.all([
                API.get("/projects"),
                API.get("/tasks"),
                API.get("/ideas") 
            ]);
            setData(resProjects.data);
            setAllTasks(resTasks.data);
            setIdeas(resIdeas.data);
        } catch (error) {
            console.error("Erreur chargement:", error);
        }
    };

    const getIdeaTitle = (id) => {
        const idea = ideas.find(i => (i.id || i.Id) == id);
        return idea ? (idea.titre || idea.Titre) : "N/A";
    };

    const handleEdit = (project) => {
        setIsEditing(true);
        const id = project.id || project.Id;
        setCurrentId(id); 
        setShowForm(true);
        setSelectedProject(null); // N-sado les détails ila kano m-hellolin
        
        reset({
            id: id,
            codeProjet: project.codeProjet || project.CodeProjet,
            nom: project.nom || project.Nom,
            description: project.description || project.Description,
            priorite: project.priorite || project.Priorite || 1,
            statut: project.statut || project.Statut || "Nouveau",
            ideaId: project.ideaId || project.IdeaId,
            requesterId: project.requesterId || project.RequesterId,
            dateDebutPrevue: project.dateDebutPrevue ? project.dateDebutPrevue.split('T')[0] : "",
            dateFinPrevue: project.dateFinPrevue ? project.dateFinPrevue.split('T')[0] : "",
            dateDebutReelle: project.dateDebutReelle ? project.dateDebutReelle.split('T')[0] : "",
            dateFinReelle: project.dateFinReelle ? project.dateFinReelle.split('T')[0] : ""
        });
    };

    const onSubmit = async (formData) => {
        try {
            const payload = {
                id: isEditing ? currentId : 0,
                codeProjet: formData.codeProjet,
                nom: formData.nom,
                description: formData.description || "",
                priorite: parseInt(formData.priorite || 1),
                statut: formData.statut || "Nouveau",
                ideaId: formData.ideaId ? parseInt(formData.ideaId) : null,
                requesterId: formData.requesterId ? String(formData.requesterId) : "",
                dateDebutPrevue: formData.dateDebutPrevue || null,
                dateFinPrevue: formData.dateFinPrevue || null,
                dateDebutReelle: formData.dateDebutReelle || null,
                dateFinReelle: formData.dateFinReelle || null
            };

            if (isEditing) {
                await API.put(`/projects/${currentId}`, payload);
                alert("Projet mis à jour !");
            } else {
                await API.post("/projects", payload);
                alert("Projet ajouté !");
            }

            reset();
            setShowForm(false);
            setIsEditing(false);
            setCurrentId(null);
            load();
        } catch (error) {
            console.error("Erreur enregistrement:", error);
        }
    };

    const handleDelete = async (id) => {
        if (!id) return;
        if (window.confirm("Supprimer ce projet ?")) {
            try {
                await API.delete(`/projects/${id}`);
                alert("Supprimé !");
                if(selectedProject?.id === id) setSelectedProject(null);
                load();
            } catch (error) {
                console.error("Erreur delete:", error);
            }
        }
    };

    const exportExcel = () => {
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "projects");
        const blob = new Blob([XLSX.write(wb, { bookType: "xlsx", type: "array" })]);
        saveAs(blob, "projects.xlsx");
    };

    return (
        <div className="container mt-4 pb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold text-primary">💻 Gestion des Projets</h3>
                <div>
                    <button className="btn btn-success me-2 shadow-sm" onClick={exportExcel}>Export Excel</button>
                    {!showForm && (
                        <button className="btn btn-primary shadow-sm" onClick={() => { setIsEditing(false); setShowForm(true); setSelectedProject(null); reset({}); }}>
                            + Nouveau Projet
                        </button>
                    )}
                </div>
            </div>

            {/* --- SECTION FORMULAIRE --- */}
            {showForm && (
                <div className="card shadow mb-4 border-primary">
                    <div className="card-header bg-primary text-white fw-bold d-flex justify-content-between align-items-center">
                        <span>{isEditing ? `📝 Modifier le Projet (ID: ${currentId})` : `🚀 Création du Projet`}</span>
                        <button className="btn-close btn-close-white" onClick={() => { setShowForm(false); setIsEditing(false); }}></button>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className="card-body">
                        <div className="row g-3">
                            <div className="col-md-3">
                                <label className="form-label fw-bold small text-danger">Code Projet *</label>
                                <input {...register("codeProjet", { required: true })} className="form-control" />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-bold small text-danger">Nom du Projet *</label>
                                <input {...register("nom", { required: true })} className="form-control" />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-bold small">Priorité</label>
                                <select {...register("priorite")} className="form-select">
                                    <option value="1">Haute (P1)</option>
                                    <option value="2">Moyenne (P2)</option>
                                    <option value="3">Basse (P3)</option>
                                </select>
                            </div>
                            <div className="col-md-12">
                                <label className="form-label fw-bold small">Description</label>
                                <textarea {...register("description")} className="form-control" rows="2"></textarea>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-bold small text-muted">Lier à l'idée</label>
                                <select {...register("ideaId")} className="form-select bg-light">
                                    <option value="">-- Choisir une idée --</option>
                                    {ideas.map(i => (
                                        <option key={i.id || i.Id} value={i.id || i.Id}>
                                            {i.titre || i.Titre}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-bold small">Requester ID</label>
                                <input type="text" {...register("requesterId")} className="form-control" />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-bold small text-info">Début Prévu</label>
                                <input type="date" {...register("dateDebutPrevue")} className="form-control" />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-bold small text-info">Fin Prévue</label>
                                <input type="date" {...register("dateFinPrevue")} className="form-control" />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-bold small text-warning">Début Réel</label>
                                <input type="date" {...register("dateDebutReelle")} className="form-control" />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label fw-bold small text-warning">Fin Réelle</label>
                                <input type="date" {...register("dateFinReelle")} className="form-control" />
                            </div>
                            <div className="col-md-12">
                                <label className="form-label fw-bold small text-primary">Statut</label>
                                <select {...register("statut")} className="form-select border-primary">
                                    <option value="Nouveau">Nouveau</option>
                                    <option value="En cours">En cours</option>
                                    <option value="Terminé">Terminé</option>
                                </select>
                            </div>
                            <div className="col-12 text-end mt-4">
                                <button type="button" className="btn btn-secondary me-2 px-4" onClick={() => { setShowForm(false); setIsEditing(false); }}>Annuler</button>
                                <button type="submit" className="btn btn-primary px-5 shadow-sm fw-bold">
                                    {isEditing ? "Mettre à jour" : "Créer le Projet"}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            {/* --- SECTION DÉTAILS DU PROJET --- */}
            {selectedProject && !showForm && (
                <div className="card shadow mb-4 border-info animated fadeIn">
                    <div className="card-header bg-info text-white d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">🔍 Détails : {selectedProject.nom || selectedProject.Nom}</h5>
                        <button className="btn-close btn-close-white" onClick={() => setSelectedProject(null)}></button>
                    </div>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-6">
                                <p><strong>Code:</strong> {selectedProject.codeProjet || selectedProject.CodeProjet}</p>
                                <p><strong>Idée:</strong> <span className="badge bg-dark">{getIdeaTitle(selectedProject.ideaId || selectedProject.IdeaId)}</span></p>
                                <p><strong>Description:</strong> {selectedProject.description || selectedProject.Description || "Pas de description"}</p>
                                <p><strong>Priorité:</strong> P{selectedProject.priorite || selectedProject.Priorite}</p>
                            </div>
                            <div className="col-md-6 border-start">
                                <p className="text-info"><strong>Planning Prévu:</strong> {selectedProject.dateDebutPrevue?.split('T')[0]} au {selectedProject.dateFinPrevue?.split('T')[0]}</p>
                                <p className="text-warning"><strong>Réalisé:</strong> {selectedProject.dateDebutReelle?.split('T')[0] || "---"} au {selectedProject.dateFinReelle?.split('T')[0] || "---"}</p>
                                <p><strong>Requester:</strong> {selectedProject.requesterId || selectedProject.RequesterId || "N/C"}</p>
                                <p><strong>Statut:</strong> <span className="badge bg-success">{selectedProject.statut || selectedProject.Statut}</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- TABLEAU --- */}
            <div className="table-responsive bg-white rounded shadow-sm border">
                <table className="table table-hover align-middle mb-0">
                    <thead className="table-dark">
                        <tr>
                            <th>Code</th>
                            <th>Nom du Projet</th>
                            <th>Idée Associée</th>
                            <th>Statut</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((p) => (
                            <tr key={p.id || p.Id} style={{ cursor: 'pointer' }} onClick={() => setSelectedProject(p)}>
                                <td className="fw-bold text-primary">{p.codeProjet || p.CodeProjet}</td>
                                <td>{p.nom || p.Nom}</td>
                                <td>
                                    <span className="badge bg-light text-dark border">
                                        {getIdeaTitle(p.ideaId || p.IdeaId)}
                                    </span>
                                </td>
                                <td><span className="badge bg-info">{p.statut || p.Statut}</span></td>
                                <td className="text-center" onClick={(e) => e.stopPropagation()}>
                                    <button 
                                        className="btn btn-outline-warning btn-sm me-2" 
                                        onClick={() => handleEdit(p)}
                                    >
                                        Modifier
                                    </button>
                                    <button 
                                        className="btn btn-outline-danger btn-sm" 
                                        onClick={() => handleDelete(p.id || p.Id)}
                                    >
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
