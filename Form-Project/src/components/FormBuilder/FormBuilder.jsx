import FormField from "./FormField";
import FormPreview from "../preview/FormPreview";

function FormBuilder({
  title,
  setTitle,
  description,
  setDescription,
  fields,
  setFields,
  styles = {
    color: "#2563eb",
    font: "Arial",
    alignment: "left",
  },
  setStyles,
  onSave,
  saveButtonText = "Save Form",
}) {
  const addField = (type) => {
    const newField = {
      label: "",
      type,
      placeholder: "",
      required: false,
      options:
        type === "dropdown" || type === "radio" || type === "checkbox"
          ? ["Option 1"]
          : [],
    };

    setFields([...fields, newField]);
  };

  const updateStyle = (key, value) => {
    setStyles({
      ...styles,
      [key]: value,
    });
  };

  const previewForm = {
    title: title || "Untitled Form",
    description: description || "Form description",
    fields,
    styles,
  };

  return (
    <div className="builder-grid">
      <div className="recent-section">
        <h2>Form Details</h2>

        <input
          className="form-input"
          placeholder="Form title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="form-input"
          placeholder="Form description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <h3>Add Fields</h3>

        <div className="field-buttons">
          {[
            "text",
            "email",
            "number",
            "textarea",
            "date",
            "dropdown",
            "radio",
            "checkbox",
          ].map((type) => (
            <button type="button" key={type} onClick={() => addField(type)}>
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="recent-section">
        <h2>Fields</h2>

        <div className="form-list">
          {fields.map((field, index) => (
            <FormField
              key={index}
              field={field}
              index={index}
              fields={fields}
              setFields={setFields}
            />
          ))}
        </div>

        <button className="primary-btn" type="button" onClick={onSave}>
          {saveButtonText}
        </button>
      </div>

      <div className="recent-section">
        <h2>Styling</h2>

        <label>Theme Color</label>
        <input
          className="form-input"
          type="color"
          value={styles.color}
          onChange={(e) => updateStyle("color", e.target.value)}
        />

        <label>Font</label>
        <select
          className="form-input"
          value={styles.font}
          onChange={(e) => updateStyle("font", e.target.value)}
        >
          <option value="Arial">Arial</option>
          <option value="Georgia">Georgia</option>
          <option value="Verdana">Verdana</option>
          <option value="Times New Roman">Times New Roman</option>
        </select>

        <label>Alignment</label>
        <select
          className="form-input"
          value={styles.alignment}
          onChange={(e) => updateStyle("alignment", e.target.value)}
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>

        <h2>Live Preview</h2>
        <FormPreview form={previewForm} />
      </div>
    </div>
  );
}

export default FormBuilder;