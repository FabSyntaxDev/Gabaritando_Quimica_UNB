import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';
import { CONFIG } from '../pass/public.js';

// Conexão Supabase
const supabase = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);

let currentSession = null;

// Tabela de referência para você criar os hashes:
// Índice 0 -> "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9"
// Índice 1 -> "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b"
// Índice 2 -> "edee29fc10303f6f14066068e826e7d6928e46950ee0b1540f28e2850989ad0d"
// Índice 3 -> "0541646011e49165731050c992dcc743b31f05501952824fa5d1ce3533a9bc9a"

async function loadUserSession() {
    try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;

        if (session) {
            currentSession = session;
            console.log("✅ Usuário logado:", session.user.email);
        } else {
            window.location.href = '../authentication/login.html';
        }
    } catch (err) {
        console.error("❌ Erro ao verificar sessão:", err.message);
    }
}

// Função de segurança: Transforma a escolha do usuário em Hash para comparação
async function getHash(input) {
    const msgUint8 = new TextEncoder().encode(input.toString());
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

const parametros = new URLSearchParams(window.location.search);
const cursoId = parametros.get('id');

if (cursoId === 'Quimica_UNB') {
    const questions = [
        {
            id: 1,
            question: "Considere uma reação elementar de primeira ordem A → B conduzida em um reator CSTR isotérmico. Se o volume do reator for duplicado, mantendo-se a vazão volumétrica constante, o que ocorre com a conversão de saída X<sub>A</sub>?",
            options: ["A. A conversão diminui proporcionalmente.", "B. A conversão dobra de valor.", "C. A conversão permanece inalterada.", "D. A conversão aumenta, mas não dobra"],
            answerHash: "edee29fc10303f6f14066068e826e7d6928e46950ee0b1540f28e2850989ad0d" // Resposta: Índice 2
        },
        {
            id: 2,
            question: "Em um reator PFR operando em fase gasosa com a reação A → 2B, como a variação do número de mols afeta o tempo espacial (τ) necessário para atingir uma conversão X?",
            options: ["O tempo espacial necessário diminui", "O tempo espacial necessário aumenta", "Permanece igual", "Depende apenas da temperatura"],
            answerHash: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b" // Resposta: Índice 1
        },
        {
            id: 3,
            question: "Para uma reação de ordem superior a 1 (n > 1), qual configuração de reatores é geralmente mais eficiente em termos de volume total?",
            options: ["Um único CSTR", "Vários CSTRs em série", "Um PFR", "Um CSTR seguido de um PFR"],
            answerHash: "edee29fc10303f6f14066068e826e7d6928e46950ee0b1540f28e2850989ad0d" // Resposta: Índice 2
        },
        {
            id: 4,
            question: "Em reações autocatalíticas, o perfil da taxa apresenta um máximo em conversão intermediária. Qual a melhor estratégia?",
            options: ["Apenas um CSTR", "Apenas um PFR", "Iniciar com um CSTR seguido de um PFR", "Iniciar com um PFR seguido de um CSTR"],
            answerHash: "edee29fc10303f6f14066068e826e7d6928e46950ee0b1540f28e2850989ad0d" // Resposta: Índice 2
        },
        {
            id: 5,
            question: "A seletividade instantânea S_D/U é maximizada mantendo-se a concentração de A baixa quando:",
            options: ["n1 > n2", "n1 < n2", "n1 = n2", "A seletividade independe da concentração de A"],
            answerHash: "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9" // Resposta: Índice 0
        },
        {
            id: 6,
            question: "O que define o Tempo de Residência Espacial (τ) em um reator de fluxo contínuo?",
            options: ["Razão volume / vazão volumétrica", "Razão vazão / volume", "Tempo médio independente do volume", "Constante de velocidade"],
            answerHash: "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9" // Resposta: Índice 0
        },
        {
            id: 7,
            question: "Em uma associação de dois CSTRs de tamanhos diferentes, a ordem altera a conversão final para 1ª ordem?",
            options: ["Sim", "Não", "Depende da vazão", "Depende da temperatura"],
            answerHash: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b" // Resposta: Índice 1
        },
        {
            id: 8,
            question: "Aumento na temperatura sempre resultará em:",
            options: ["Aumento da constante de velocidade", "Diminuição da constante", "Aumento da energia de ativação", "Diminuição da energia de ativação"],
            answerHash: "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9" // Resposta: Índice 0
        },
        {
            id: 9,
            question: "Para a mesma produção, o volume de um CSTR comparado ao de batelada para conversões altas é:",
            options: ["Menor", "Igual", "Maior", "Independente"],
            answerHash: "edee29fc10303f6f14066068e826e7d6928e46950ee0b1540f28e2850989ad0d" // Resposta: Índice 2
        },
        {
            id: 10,
            question: "O que um valor de Da >> 1 indica em um CSTR?",
            options: ["Reação lenta", "Reação rápida", "Regime transiente", "Conversão baixa"],
            answerHash: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b" // Resposta: Índice 1
        }
    ];

    const wrapper = document.getElementById('questions-wrapper');
    const form = document.getElementById('quiz-form');
    const resultDiv = document.getElementById('result');

    function renderQuiz() {
        wrapper.innerHTML = questions.map((q, qIndex) => `
            <div class="question-block">
                <span class="question-text">${qIndex + 1}. ${q.question}</span>
                ${q.options.map((opt, optIndex) => `
                    <label class="option-label">
                        <input type="radio" name="question-${qIndex}" value="${optIndex}" required>
                        ${opt}
                    </label>
                `).join('')}
            </div>
        `).join('');
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        resultDiv.innerHTML = "⌛ Processando resultados...";
        
        let score = 0;
        const respostasSubmit = [];

        // Loop assíncrono para validar hashes
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            const selected = form.querySelector(`input[name="question-${i}"]:checked`);
            const selectedValue = selected ? parseInt(selected.value, 10) : null;
            
            const userHash = await getHash(selectedValue);
            const isCorrect = (userHash === q.answerHash);

            if (isCorrect) score++;

            respostasSubmit.push({
                question_id: q.id,
                selected_option: selectedValue,
                is_correct: isCorrect
            });
        }

        if (!currentSession) await loadUserSession();

        const payload = {
            user_id: currentSession?.user?.id,
            curso_id: cursoId || 'Quimica_UNB',
            prova_nome: cursoId || 'Quimica_UNB',
            respostas: respostasSubmit,
            nota_final: score,
            data_envio: new Date().toISOString()
        };

        const { error } = await supabase.from('respostas_provas_1').insert([payload]);

        if (error) {
            console.error('❌ Erro Supabase:', error.message);
            resultDiv.innerHTML = `<p class="error-message">Não é possivel reenviar o formulario.</p>`;
        } else {
            resultDiv.innerHTML = `<h3>Resultado: ${score} / ${questions.length}</h3>
                                   <p class="success-message">Respostas enviadas com sucesso!</p>`;
        }

        window.scrollTo(0, document.body.scrollHeight);
    });

    loadUserSession().then(() => renderQuiz());
}