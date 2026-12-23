fetch("student.json")
    .then(response => response.json())
    .then(data => {
        console.log("Loaded student.json successfully:", data);
    })
    .catch(err => {
        console.log("Run via Live Server or GitHub Pages to load student.json:", err);
    });