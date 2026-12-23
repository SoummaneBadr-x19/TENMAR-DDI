import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { getIdeas, createIdea, transformIdea, getRequesters, deleteIdea, updateIdea } from "../api/api";
import { useNavigate } from "react-router-dom"; // Import manquant pour navigate

export default function Ideas() {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [ideas, setIdeas] = useState([]);
    const [requesters, setRequesters] = useState([]);
    const [editingIdea, setEditingIdea] = useState(null);
    
    // --- NOUVEL ÉTAT : Pour afficher/masquer le formulaire ---
    const [showForm, setShowForm] = useState(false);
    
    const navigate = useNavigate();

    const load = () => {
        getIdeas().then((r) => setIdeas(r.data)).catch(e => console.error("Erreur Ideas:", e));
        getRequesters().then((r) => {
            setRequesters(r.data);
        }).catch(e => console.error("Erreur Requesters:", e));
    };

    const handleEditClick = (idea) => {
        setEditingIdea(idea);
        setShowForm(true); // On affiche le formulaire lors de la modification
        reset({
            ...idea,
            requesterId: idea.requesterId || idea.RequesterId
        });
        window.scrollTo(0, 0);
    };

    useEffect(() => { load(); }, []);

    const onSubmit = async (data) => {
        const formattedData = {
            ...data,
            id: editingIdea ? (editingIdea.id || editingIdea.Id) : 0,
            requesterId: parseInt(data.requesterId),
            date: editingIdea ? (editingIdea.date || editingIdea.Date) : new Date().toISOString()
        };

        try {
            if (editingIdea) {
                await updateIdea(formattedData.id, formattedData);
                alert("Idée mise à jour !");
            } else {
                await createIdea(formattedData);
                alert("Idée enregistrée avec succès !");
            }
            setEditingIdea(null);
            setShowForm(false); // On cache le formulaire après succès
            reset();
            load();
        } catch (error) {
            console.error("Erreur lors de l'envoi:", error);
            alert("Une erreur est survenue.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Voulez-vous vraiment supprimer cette idée ?")) {
            try {
                await deleteIdea(id);
                load();
            } catch (error) {
                console.error("Erreur lors de la suppression:", error);
            }
        }
    };

    const getRequesterName = (id) => {
        const req = requesters.find((r) => Number(r.id || r.Id) === Number(id));
        return req ? (req.nomComplet || req.NomComplet) : "Inconnu";
    };

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold m-0">ℹ️ Gestion des Idées</h3>
                
                {/* BOUTON POUR AFFICHER LE FORMULAIRE */}
                {!showForm && (
                    <button className="btn btn-primary" onClick={() => setShowForm(true)}>
                        + Ajouter une Idée
                    </button>
                )}
            </div>

            {/* FORMULAIRE CONDITIONNEL */}
            {showForm && (
                <div className="mb-5">
                    {editingIdea && <div className="alert alert-info">Mode modification : ID #{editingIdea.id || editingIdea.Id}</div>}
                    
                    <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-sm border-primary">
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">Titre</label>
                                <input {...register("titre", { required: true })} className="form-control" />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Requester</label>
                                <select {...register("requesterId", { required: true })} className="form-select">
                                    <option value="">-- Sélectionner --</option>
                                    {requesters.map((r, index) => (
                                        <option key={(r.id || r.Id) || index} value={r.id || r.Id}>
                                            {r.nomComplet || r.NomComplet}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-12">
                                <label className="form-label">Description</label>
                                <textarea {...register("description")} className="form-control" rows="2"></textarea>
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Catégorie</label>
                                <input {...register("categorie")} className="form-control" />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Bénéfice</label>
                                <input {...register("benefice")} className="form-control" />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Effort (Jours)</label>
                                <input type="number" {...register("effort")} className="form-control" />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Priorité</label>
                                <select {...register("priorite")} className="form-select">
                                    <option value="Basse">Basse</option>
                                    <option value="Moyenne">Moyenne</option>
                                    <option value="Haute">Haute</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Statut</label>
                                <select {...register("statut")} className="form-select">
                                    <option value="Nouvelle">Nouvelle</option>
                                    <option value="À étudier">À étudier</option>
                                    <option value="Acceptée">Acceptée</option>
                                    <option value="Refusée">Refusée</option>
                                </select>
                            </div>
                        </div>
                        
                        <div className="d-flex gap-2 mt-4">
                            <button type="submit" className="btn btn-success">
                                {editingIdea ? "Mettre à jour" : "Enregistrer"}
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={() => { 
                                setEditingIdea(null); 
                                setShowForm(false); 
                                reset(); 
                            }}>
                                Annuler
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* TABLEAU TOUJOURS VISIBLE */}
            <div className="table-responsive">
                <table className="table table-hover table-bordered bg-white shadow-sm">
                    <thead className="table-dark">
                        <tr>
                            <th>Titre</th>
                            <th>Demandeur</th>
                            <th>Priorité</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {ideas.map((i, index) => (
                            <tr key={(i.id || i.Id) || index}>
                                <td>{i.titre || i.Titre}</td>
                                <td>{getRequesterName(i.requesterId || i.RequesterId)}</td>
                                <td>{i.priorite || i.Priorite}</td>
                                <td>
                                    <span className={`badge ${i.statut === 'Acceptée' ? 'bg-success' : 'bg-secondary'}`}>
                                        {i.statut || i.Statut}
                                    </span>
                                </td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-warning btn-sm" onClick={() => handleEditClick(i)}>Modifier</button>
                                        <button className="btn btn-success btn-sm" onClick={() => {
                                            const id = i.id || i.Id;
                                            if(id) transformIdea(id).then(load);
                                        }}>Transformer</button>
                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(i.id || i.Id)}>Supprimer</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
// import { useForm } from "react-hook-form";
// import { useEffect, useState } from "react";
// import { getIdeas, createIdea, transformIdea, getRequesters, deleteIdea, updateIdea } from "../api/api";
// import { useNavigate } from "react-router-dom";

// export default function Ideas() {
//     const { register, handleSubmit, reset, formState: { errors } } = useForm();
//     const [ideas, setIdeas] = useState([]);
//     const [requesters, setRequesters] = useState([]);
//     const [editingIdea, setEditingIdea] = useState(null);
//     const [showForm, setShowForm] = useState(false);
    
//     const navigate = useNavigate();

//     const load = async () => {
//         try {
//             const [resIdeas, resReqs] = await Promise.all([getIdeas(), getRequesters()]);
//             setIdeas(resIdeas.data);
//             setRequesters(resReqs.data);
//         } catch (e) {
//             console.error("Erreur chargement Ideas/Requesters:", e);
//         }
//     };

//     useEffect(() => { load(); }, []);

//     const handleEditClick = (idea) => {
//         setEditingIdea(idea);
//         setShowForm(true);
//         reset({
//             titre: idea.titre || idea.Titre,
//             requesterId: idea.requesterId || idea.RequesterId,
//             description: idea.description || idea.Description,
//             categorie: idea.categorie || idea.Categorie,
//             benefice: idea.benefice || idea.Benefice,
//             effort: idea.effort || idea.Effort,
//             priorite: idea.priorite || idea.Priorite,
//             statut: idea.statut || idea.Statut
//         });
//         window.scrollTo(0, 0);
//     };

//     const onSubmit = async (data) => {
//         const id = editingIdea ? (editingIdea.id || editingIdea.Id) : 0;
//         const formattedData = {
//             ...data,
//             id: id,
//             requesterId: parseInt(data.requesterId),
//             date: editingIdea ? (editingIdea.date || editingIdea.Date) : new Date().toISOString()
//         };

//         try {
//             if (editingIdea) {
//                 await updateIdea(id, formattedData);
//                 alert("Idée mise à jour !");
//             } else {
//                 await createIdea(formattedData);
//                 alert("Idée enregistrée !");
//             }
//             cancelEdit();
//             load();
//         } catch (error) {
//             console.error("Erreur envoi:", error);
//             alert("Une erreur est survenue.");
//         }
//     };

//     const cancelEdit = () => {
//         setEditingIdea(null);
//         setShowForm(false);
//         reset({});
//     };

//     const handleDelete = async (id) => {
//         if (window.confirm("Supprimer cette idée ?")) {
//             try {
//                 await deleteIdea(id);
//                 load();
//             } catch (error) { console.error(error); }
//         }
//     };

//     const getRequesterName = (id) => {
//         const req = requesters.find((r) => Number(r.id || r.Id) === Number(id));
//         return req ? (req.nomComplet || req.NomComplet) : "Inconnu";
//     };

//     return (
//         <div className="container mt-4 pb-5">
//             <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h3 className="fw-bold m-0 text-primary">ℹ️ Gestion des Idées</h3>
//                 {!showForm && (
//                     <button className="btn btn-primary shadow-sm" onClick={() => setShowForm(true)}>
//                         + Ajouter une Idée
//                     </button>
//                 )}
//             </div>

//             {showForm && (
//                 <div className="card shadow mb-5 border-primary">
//                     <div className="card-header bg-primary text-white fw-bold">
//                         {editingIdea ? "📝 Modifier l'Idée" : "💡 Nouvelle Idée"}
//                     </div>
//                     <form onSubmit={handleSubmit(onSubmit)} className="card-body">
//                         <div className="row g-3">
//                             <div className="col-md-6">
//                                 <label className="form-label small fw-bold">Titre *</label>
//                                 <input {...register("titre", { required: true })} className={`form-control ${errors.titre ? 'is-invalid' : ''}`} />
//                             </div>
//                             <div className="col-md-6">
//                                 <label className="form-label small fw-bold">Demandeur *</label>
//                                 <select {...register("requesterId", { required: true })} className="form-select">
//                                     <option value="">-- Sélectionner --</option>
//                                     {requesters.map((r) => (
//                                         <option key={r.id || r.Id} value={r.id || r.Id}>
//                                             {r.nomComplet || r.NomComplet}
//                                         </option>
//                                     ))}
//                                 </select>
//                             </div>
//                             <div className="col-md-12">
//                                 <label className="form-label small fw-bold">Description</label>
//                                 <textarea {...register("description")} className="form-control" rows="2"></textarea>
//                             </div>
//                             <div className="col-md-4">
//                                 <label className="form-label small fw-bold">Catégorie</label>
//                                 <input {...register("categorie")} className="form-control" />
//                             </div>
//                             <div className="col-md-4">
//                                 <label className="form-label small fw-bold">Bénéfice</label>
//                                 <input {...register("benefice")} className="form-control" />
//                             </div>
//                             <div className="col-md-4">
//                                 <label className="form-label small fw-bold">Effort (Jours)</label>
//                                 <input type="number" {...register("effort")} className="form-control" />
//                             </div>
//                             <div className="col-md-6">
//                                 <label className="form-label small fw-bold">Priorité</label>
//                                 <select {...register("priorite")} className="form-select">
//                                     <option value="Basse">Basse</option>
//                                     <option value="Moyenne">Moyenne</option>
//                                     <option value="Haute">Haute</option>
//                                 </select>
//                             </div>
//                             <div className="col-md-6">
//                                 <label className="form-label small fw-bold">Statut</label>
//                                 <select {...register("statut")} className="form-select">
//                                     <option value="Nouvelle">Nouvelle</option>
//                                     <option value="À étudier">À étudier</option>
//                                     <option value="Acceptée">Acceptée</option>
//                                     <option value="Refusée">Refusée</option>
//                                 </select>
//                             </div>
//                         </div>
//                         <div className="d-flex gap-2 mt-4">
//                             <button type="submit" className="btn btn-success px-4">Enregistrer</button>
//                             <button type="button" className="btn btn-secondary px-4" onClick={cancelEdit}>Annuler</button>
//                         </div>
//                     </form>
//                 </div>
//             )}

//             <div className="table-responsive bg-white shadow-sm rounded">
//                 <table className="table table-hover align-middle mb-0">
//                     <thead className="table-dark">
//                         <tr>
//                             <th>Titre</th>
//                             <th>Demandeur</th>
//                             <th>Priorité</th>
//                             <th>Statut</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {ideas.map((i) => (
//                             <tr key={i.id || i.Id}>
//                                 <td className="fw-bold">{i.titre || i.Titre}</td>
//                                 <td><span className="badge bg-light text-dark border">{getRequesterName(i.requesterId || i.RequesterId)}</span></td>
//                                 <td>{i.priorite || i.Priorite}</td>
//                                 <td>
//                                     <span className={`badge ${i.statut === 'Acceptée' ? 'bg-success' : 'bg-secondary'}`}>
//                                         {i.statut || i.Statut}
//                                     </span>
//                                 </td>
//                                 <td>
//                                     <div className="btn-group">
//                                         <button className="btn btn-outline-warning btn-sm" onClick={() => handleEditClick(i)}>Modifier</button>
//                                         <button className="btn btn-outline-success btn-sm" onClick={() => {
//                                             const id = i.id || i.Id;
//                                             transformIdea(id).then(() => { navigate(`/projects?ideaId=${id}`); });
//                                         }}>Transformer</button>
//                                         <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(i.id || i.Id)}>Supprimer</button>
//                                     </div>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// }