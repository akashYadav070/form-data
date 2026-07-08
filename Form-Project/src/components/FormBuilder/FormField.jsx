function FormField({ field, index, fields, setFields }) {
  const updateField = (key, value) => {
    const updatedFields = [...fields];
    updatedFields[index][key] = value;
    setFields(updatedFields);
  };

  const updateOption = (optionIndex, value) => {
    const updatedFields = [...fields];
    updatedFields[index].options[optionIndex] = value;
    setFields(updatedFields);
  };

  const addOption = () => {
    const updatedFields = [...fields];
    updatedFields[index].options.push(
      `Option ${updatedFields[index].options.length + 1}`
    );
    setFields(updatedFields);
  };

  const removeField = () => {
    setFields(fields.filter((_, i) => i !== index));
  };

  return (
    <div className="form-card">
      <div style={{ width: "100%" }}>
        <input
          className="form-input"
          placeholder="Field Label"
          value={field.label}
          onChange={(e) => updateField("label", e.target.value)}
        />

        <input
          className="form-input"
          placeholder="Placeholder"
          value={field.placeholder}
          onChange={(e) => updateField("placeholder", e.target.value)}
        />

        <p>
          <strong>Type:</strong> {field.type}
        </p>

        <label className="option-label">
          <input
            type="checkbox"
            checked={field.required}
            onChange={(e) => updateField("required", e.target.checked)}
          />
          Required
        </label>

        {(field.type === "dropdown" ||
          field.type === "radio" ||
          field.type === "checkbox") && (
          <>
            <h4>Options</h4>

            {field.options.map((option, optionIndex) => (
              <input
                key={optionIndex}
                className="form-input"
                value={option}
                onChange={(e) => updateOption(optionIndex, e.target.value)}
              />
            ))}

            <button type="button" className="primary-btn" onClick={addOption}>
              + Add Option
            </button>
          </>
        )}

        <br />
        <button type="button" className="delete-btn" onClick={removeField}>
          Delete Field
        </button>
      </div>
    </div>
  );
}

export default FormField;