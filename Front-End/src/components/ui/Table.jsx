// import React from "react";

// export default function Table({ columns, data, onEdit, onDelete }) {
//   // 1. Ila kant l-data khawya
//   if (!data || data.length === 0) {
//     return (
//       <div className="alert alert-info text-center m-5 shadow-sm">
//         Aucune donnée trouvée.
//       </div>
//     );
//   }

//   // 2. Kan-akhdou l-keys (id, nom, email...) men l-objet l-owl
//   const itemKeys = Object.keys(data[0]);

//   return (
//     <div className="table-responsive shadow-sm rounded">
//       <table className="table table-bordered table-hover mb-0 align-middle">
//         <thead className="table-dark">
//           <tr>
//             {/* Headers dyal l-colonnes */}
//             {columns.map((col, i) => (
//               <th key={i} className="text-uppercase fw-bold small">
//                 {col}
//               </th>
//             ))}
//             <th className="text-center fw-bold small">ACTIONS</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((item, index) => {
//             // Kan-akhdou l-ID s7i7 (id sghira aw Id kbira)
//             const itemId = item.id || item.Id;

//             return (
//               <tr key={itemId || index}>
//                 {/* Kandouzou 3la l-keys li jaw men l-backend (sauf l-ID) */}
//                 {itemKeys
//                   .filter((key) => key.toLowerCase() !== "id")
//                   .map((key, i) => (
//                     <td key={i}>
//                       {/* Ila kant l-data boolean (b7al Actif/Status) */}
//                       {typeof item[key] === "boolean" ? (
//                         <span className={`badge rounded-pill ${item[key] ? "bg-success" : "bg-secondary"}`}>
//                           {item[key] ? "Oui" : "Non"}
//                         </span>
//                       ) : (
//                         item[key]?.toString() || "-"
//                       )}
//                     </td>
//                   ))}

//                 {/* Boutons d'actions */}
//                 <td className="text-center">
//                   {onEdit && (
//                     <button
//                       className="btn btn-warning btn-sm me-2 shadow-sm"
//                       onClick={() => onEdit(item)}
//                     >
//                       Edit
//                     </button>
//                   )}
//                   <button
//                     className="btn btn-danger btn-sm shadow-sm"
//                     onClick={() => onDelete(itemId)} // Hna l-ID ghadi i-mchi s7i7 100%
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }
// import React from "react";

// export default function Table({ columns, data, onEdit, onDelete }) {
//   if (!data || data.length === 0) {
//     return <div className="alert alert-info text-center m-5">Aucune donnée trouvée.</div>;
//   }

//   // Kan-akhdou l-keys men l-data (nom, email, etc.) bla ma n-akhdou l-id
//   const itemKeys = Object.keys(data[0]);

//   return (
//     <div className="table-responsive">
//       <table className="table table-bordered table-hover mb-0">
//         <thead className="table-dark">
//           <tr>
//             {columns.map((col, i) => (
//               <th key={i}>{col}</th>
//             ))}
//             <th className="text-center">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {data.map((item, index) => {
//             // Bach n-hnnou rask: id sghira aw Id kbira
//             const currentId = item.id || item.Id;

//             return (
//               <tr key={currentId || index}>
//                 {itemKeys
//                   .filter((key) => key.toLowerCase() !== "id")
//                   .map((key, i) => (
//                     <td key={i}>
//                       {typeof item[key] === "boolean" ? (
//                         <span className={`badge ${item[key] ? "bg-success" : "bg-secondary"}`}>
//                           {item[key] ? "Oui" : "Non"}
//                         </span>
//                       ) : (
//                         item[key]?.toString() || "-"
//                       )}
//                     </td>
//                   ))}
//                 <td className="text-center">
//                   <button className="btn btn-warning btn-sm me-2" onClick={() => onEdit(item)}>
//                     Edit
//                   </button>
//                   <button 
//                     className="btn btn-danger btn-sm" 
//                     onClick={() => onDelete(currentId)} // Daba l-ID ghadi i-mchi s7i7
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>
//   );
// }
import React from 'react';

export default function Table({ columns, data, onEdit, onDelete }) {
    // Ila makantch data, mat-renderi walou bach may-t-plantach l-code
    if (!data || data.length === 0) {
        return (
            <div className="alert alert-info mt-3">
                Aucune donnée disponible.
            </div>
        );
    }

    // Kan-akhdou l-keys men l-objet l-owl bach n-affichiw les colonnes automatique
    // Kan-filteriw "id" bach mat-banf f wast l-ghars (Table body)
    const itemKeys = Object.keys(data[0]);

    return (
        <div className="table-responsive">
            <table className="table table-bordered table-hover mb-0 table-dark">
                <thead>
                    <tr>
                        {columns.map((col, i) => (
                            <th key={i}>{col}</th>
                        ))}
                        <th className="text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => {
                        // Bach n-hnnou rask: id sghira aw Id kbira
                        const currentId = item.id || item.Id;

                        return (
                            <tr key={currentId || index}>
                                {itemKeys
                                    .filter((key) => key.toLowerCase() !== "id")
                                    .map((key, i) => (
                                        <td key={i}>
                                            {typeof item[key] === "boolean" ? (
                                                <span className={`badge ${item[key] ? "bg-success" : "bg-secondary"}`}>
                                                    {item[key] ? "Oui" : "Non"}
                                                </span>
                                            ) : (
                                                item[key]?.toString() || "-"
                                            )}
                                        </td>
                                    ))}
                                <td className="text-center">
                                    <button 
                                        className="btn btn-warning btn-sm me-2" 
                                        onClick={() => onEdit(item)}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="btn btn-danger btn-sm" 
                                        onClick={() => onDelete(currentId)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}