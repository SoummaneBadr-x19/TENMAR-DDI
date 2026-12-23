import { useState, useEffect } from "react";

export default function ModalForm({
  show,
  onClose,
  onSave,
  fields,
  initialData
}) {

  const [form, setForm] = useState({});

  useEffect(()=>{
    setForm(initialData || {});
  },[initialData]);

  if(!show) return null;

  return (
    <div className="modal d-block bg-dark bg-opacity-50">

      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Form</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">

            {fields.map(field=>(
              <div key={field.name} className="mb-2">

                <label>{field.label}</label>

                <input
                  type={field.type || "text"}
                  className="form-control"
                  value={form[field.name] || ""}
                  onChange={(e)=>setForm({
                    ...form,
                    [field.name]: e.target.value
                  })}
                />

              </div>
            ))}

          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>

            <button
              className="btn btn-primary"
              onClick={()=>onSave(form)}
            >
              Save
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}