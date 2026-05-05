const courses = [
    {
        id: "Quimica_UNB",
        title: "Quimica_Nivel_1",
        category: "Quimica",
        icon: "🧪"
    },
    {
        id: "ui-ux-design",
        title: "Design de Interface (UI/UX)",
        category: "Design",
        icon: "🎨"
    },
    {
        id: "cyber-security",
        title: "Segurança da Informação",
        category: "Segurança",
        icon: "🔒"
    }
];

function renderCourses() {
    const container = document.getElementById('courseContainer');
    
    container.innerHTML = courses.map(course => `
        <div class="card" onclick="redirecionar('${course.id}')">
            <div class="card-img">${course.icon}</div>
            <div class="card-content">
                <span class="card-tag">${course.category}</span>
                <h3>${course.title}</h3>
                <p>Clique para acessar o conteúdo deste módulo.</p>
            </div>
        </div>
    `).join('');
}

function redirecionar(courseId) {
    window.location.href = `../exame/prova.html?id=${courseId}`;
}

renderCourses();