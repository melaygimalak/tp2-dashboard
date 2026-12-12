const graphiqueInscriptions = document.querySelector("#graph-inscriptions");

new Chart(graphiqueInscriptions, {
    type: "line",

    data: {
        labels: ["Sept.", "Oct.", "Nov.", "Déc."],

        datasets: [{
            label: "Inscriptions",
            data: [32, 45, 28, 19]
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

// Graphique de répartition par filière
const graphiqueFilieres = document.querySelector("#graph-filieres");

new Chart(graphiqueFilieres, {
    type: "doughnut",

    data: {
        labels: ["Informatique", "Réseaux", "Gestion"],

        datasets: [{
            label: "Étudiants",
            data: [50, 30, 20]
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});