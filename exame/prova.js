import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';
import { CONFIG } from '../pass/public.js';

// Conexão Supabase
const supabase = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);

let currentSession = null;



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



//Termino da opção 1



if (cursoId === 'Quimica_UNB_2') {
const questions = [
        {
            id: 1,
            question: "Em um reator CSTR operando em estado estacionário com uma reação de 2ª ordem (2A → B), a conversão de saída é XA = 0,5. Se alterarmos o reator para um PFR com o mesmo volume e condições de alimentação, qual será a nova conversão aproximada?",
            options: ["A. XA ≈ 0,50 (permanece igual)", "B. XA ≈ 0,67", "C. XA ≈ 0,75", "D. XA ≈ 0,82"],
            answerHash: "edee29fc10303f6f14066068e826e7d6928e46950ee0b1540f28e2850989ad0d"
        },
        {
            id: 2,
            question: "Considere a reação gasosa A → 3B em um PFR com queda de pressão significativa. Se o coeficiente de queda de pressão (α) dobrar devido ao acúmulo de finos no leito, como o volume do reator deve ser alterado para manter a mesma conversão X?",
            options: ["O volume deve permanecer constante", "O volume necessário aumenta de forma não linear", "O volume diminui para compensar a velocidade", "A conversão torna-se independente do volume"],
            answerHash: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b"
        },
        {
            id: 3,
            question: "Para uma rede de reações em série-paralelo (A + B → R e R + B → S), onde o objetivo é maximizar o produto intermediário R, e as ordens de reação são n1 = 1,5 e n2 = 0,5 em relação a B, qual a melhor estratégia de alimentação?",
            options: ["Manter concentração de B alta (PFR ou batelada)", "Manter concentração de B baixa (CSTR ou semi-batelada)", "Alimentação intermitente de A em B puro", "A configuração não afeta a seletividade"],
            answerHash: "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9"
        },
        {
            id: 4,
            question: "Em um CSTR não-isotérmico onde ocorre uma reação exotérmica de 1ª ordem, o balanço de energia gera uma curva de geração de calor G(T) sigmoidal. Se a reta de remoção de calor R(T) interceptar G(T) em três pontos, o ponto intermediário representa:",
            options: ["Um estado de extinção estável", "Um estado de ignição estável", "Um ponto de operação instável (sela)", "O ponto de máxima conversão teórica"],
            answerHash: "edee29fc10303f6f14066068e826e7d6928e46950ee0b1540f28e2850989ad0d"
        },
        {
            id: 5,
            question: "No estudo de dispersão em reatores não ideais, se o número de Peclet (Pe) tende a zero, o comportamento do reator se aproxima de:",
            options: ["Um CSTR ideal", "Um PFR ideal", "Um reator de batelada perfeito", "Um reator com escoamento estratificado"],
            answerHash: "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9"
        },
        {
            id: 6,
            question: "Para uma reação enzimática seguindo a cinética de Michaelis-Menten em um CSTR, ocorre o fenômeno de washout quando:",
            options: ["A taxa de diluição (D) supera a taxa específica de crescimento máxima (μmax)", "A concentração de substrato é nula", "O volume do reator é infinito", "A conversão atinge 100%"],
            answerHash: "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9"
        },
        {
            id: 7,
            question: "Em um sistema de reatores CSTR em série para uma reação de ordem n > 1, como a distribuição de volumes afeta a conversão total para um volume total fixo (Vtotal)?",
            options: ["Volumes desiguais aumentam a conversão", "Volumes iguais minimizam o volume total para uma conversão fixa", "O maior reator deve vir sempre primeiro", "A ordem dos volumes não altera a conversão para n > 1"],
            answerHash: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b"
        },
        {
            id: 8,
            question: "Considerando a lei de Arrhenius, se uma reação possui uma energia de ativação E muito alta, a sensibilidade da taxa de reação a pequenas flutuações de temperatura será:",
            options: ["Extremamente alta (comportamento de explosão ou extinção)", "Mínima, tornando o reator inerentemente seguro", "Linear em relação a T", "Nula em temperaturas acima de 500 K"],
            answerHash: "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9"
        },
        {
            id: 9,
            question: "A análise de um gráfico de Levenspiel (1/-rA vs XA) para uma reação adiabática reversível mostra um comportamento de mínimo na função. Qual a configuração ótima?",
            options: ["Um único PFR", "Um único CSTR", "Um CSTR operando no ponto de taxa máxima seguido de um PFR", "Dois PFRs com resfriamento intermediário"],
            answerHash: "edee29fc10303f6f14066068e826e7d6928e46950ee0b1540f28e2850989ad0d"
        },
        {
            id: 10,
            question: "O módulo de Thiele (φ) relaciona a taxa de reação intrínseca com a taxa de difusão em catalisadores porosos. Se φ = 30, o fator de eficácia (η) será aproximadamente:",
            options: ["η ≈ 1,0", "η ≈ 1/30", "η ≈ 30", "η ≈ 0,5"],
            answerHash: "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b"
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
            curso_id: cursoId || 'Quimica_UNB_2',
            prova_nome: cursoId || 'Quimica_UNB_2',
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