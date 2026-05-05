const parametros = new URLSearchParams(window.location.search);

const cursoId = parametros.get('id');

if (cursoId === 'Quimica_UNB') {
    alert("foi");
} else if (cursoId === 'ui-ux-design') {
    console.log("erro");
} 