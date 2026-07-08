function exportCSV(responses) {
  if (!responses.length) {
    alert("No responses available");
    return;
  }

  const rows = [];

  responses.forEach((response) => {
    const obj = {};

    response.answers.forEach((answer) => {
      obj[answer.label] = Array.isArray(answer.value)
        ? answer.value.join(", ")
        : answer.value;
    });

    rows.push(obj);
  });

  const headers = Object.keys(rows[0]);

  const csv = [
    headers.join(","),
    ...rows.map((row) =>
      headers
        .map((header) => `"${row[header] ?? ""}"`)
        .join(",")
    ),
  ].join("\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "responses.csv";

  link.click();

  URL.revokeObjectURL(url);
}

export default exportCSV;