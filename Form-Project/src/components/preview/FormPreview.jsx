function FormPreview({ form }) {
  if (!form) return null;

  return (
    <div
      className="preview-box"
      style={{
        fontFamily: form.styles?.font || "Arial",
        textAlign: form.styles?.alignment || "left",
      }}
    >
      <h2 style={{ color: form.styles?.color || "#2563eb" }}>
        {form.title}
      </h2>

      <p>{form.description}</p>

      {form.fields?.map((field, index) => (
        <div className="fill-field" key={index}>
          <label>
            {field.label || "Untitled Field"}
            {field.required && <span style={{ color: "red" }}> *</span>}
          </label>

          {field.type === "text" && (
            <input className="form-input" placeholder={field.placeholder} disabled />
          )}

          {field.type === "email" && (
            <input className="form-input" type="email" placeholder={field.placeholder} disabled />
          )}

          {field.type === "number" && (
            <input className="form-input" type="number" placeholder={field.placeholder} disabled />
          )}

          {field.type === "date" && (
            <input className="form-input" type="date" disabled />
          )}

          {field.type === "textarea" && (
            <textarea className="form-input" placeholder={field.placeholder} disabled />
          )}

          {field.type === "dropdown" && (
            <select className="form-input" disabled>
              <option>Select option</option>
              {field.options?.map((option, i) => (
                <option key={i}>{option}</option>
              ))}
            </select>
          )}

          {field.type === "radio" &&
            field.options?.map((option, i) => (
              <label key={i} className="option-label">
                <input type="radio" disabled /> {option}
              </label>
            ))}

          {field.type === "checkbox" &&
            field.options?.map((option, i) => (
              <label key={i} className="option-label">
                <input type="checkbox" disabled /> {option}
              </label>
            ))}
        </div>
      ))}
    </div>
  );
}

export default FormPreview;