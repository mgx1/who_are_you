export const dimensions=["estrategia","coragem","ambicao","empatia","independencia","controle","lealdade","justica"];
export const originalQuestions=[
 {q:"Uma crise explode e ninguém sabe o que fazer. Qual é seu primeiro movimento?",a:[
  ["Observo tudo e monto um plano antes de agir.",{estrategia:3,controle:2,independencia:1}],
  ["Vou direto para onde precisam de ajuda.",{coragem:3,empatia:2,justica:1}],
  ["Procuro entender quem está por trás disso.",{estrategia:2,ambicao:2,controle:1}],
  ["Reúno pessoas confiáveis. Ninguém resolve tudo sozinho.",{lealdade:3,empatia:2,justica:1}]]},
 {q:"Você encontra uma tecnologia capaz de mudar o mundo. O que faria?",a:[
  ["Criaria regras para impedir que ela caia nas mãos erradas.",{justica:3,controle:2,empatia:1}],
  ["Usaria para alcançar algo grandioso, mesmo que me temam.",{ambicao:3,controle:1,independencia:1}],
  ["Estudaria cada detalhe antes de tomar qualquer decisão.",{estrategia:3,controle:2}],
  ["Compartilharia os benefícios com quem mais precisa.",{empatia:3,lealdade:1,justica:2}]]},
 {q:"Alguém em quem você confiava te traiu. Sua reação?",a:[
  ["Me afasto e nunca mais dou a mesma abertura.",{independencia:3,controle:2}],
  ["Quero entender o motivo antes de decidir.",{estrategia:2,empatia:1,controle:2}],
  ["A pessoa vai responder pelo que fez.",{justica:3,coragem:1,controle:1}],
  ["Dói, mas não abandono meus princípios por isso.",{lealdade:3,empatia:2}]]},
 {q:"Qual frase mais combina com sua visão de mundo?",a:[
  ["Conhecimento e preparo vencem força bruta.",{estrategia:3,controle:2}],
  ["O impossível só existe até alguém tentar.",{coragem:3,ambicao:1}],
  ["O mundo respeita quem tem poder para mudá-lo.",{ambicao:3,independencia:1}],
  ["Poder sem responsabilidade não vale nada.",{justica:3,empatia:2}]]},
 {q:"Em uma equipe, qual papel você naturalmente assume?",a:[
  ["A mente por trás da operação.",{estrategia:3,controle:2}],
  ["Quem toma a frente quando tudo desanda.",{coragem:3,justica:1}],
  ["O independente que aparece quando é necessário.",{independencia:3,coragem:1}],
  ["A pessoa que mantém todos unidos.",{lealdade:3,empatia:2}]]},
 {q:"Você precisa escolher entre duas decisões difíceis. O que pesa mais?",a:[
  ["O resultado a longo prazo.",{estrategia:2,controle:2,ambicao:1}],
  ["Fazer o que considero certo.",{justica:3,empatia:1}],
  ["Proteger quem é importante para mim.",{lealdade:3,empatia:2}],
  ["Não deixar que decidam meu destino.",{independencia:3,ambicao:1}]]},
 {q:"Quando alguém subestima você, o que acontece?",a:[
  ["Deixo os resultados falarem.",{controle:3,estrategia:2}],
  ["Transformo isso em combustível para superar todos.",{ambicao:3,coragem:1}],
  ["Não perco tempo tentando provar nada.",{independencia:3,controle:1}],
  ["Uso a oportunidade para surpreender e ajudar.",{empatia:2,coragem:2,justica:1}]]},
 {q:"Qual seria seu maior desafio em uma jornada extraordinária?",a:[
  ["Confiar nos outros e dividir o controle.",{controle:-1,lealdade:1,empatia:1}],
  ["Saber quando recuar e preservar a mim mesmo.",{coragem:1,controle:1,empatia:1}],
  ["Não deixar a ambição falar mais alto.",{ambicao:1,justica:1,empatia:1}],
  ["Aceitar que nem tudo pode ser consertado.",{justica:1,controle:1,estrategia:1}]]},
 {q:"Uma pessoa inocente é acusada injustamente, mas defendê-la pode custar caro. Você...",a:[
  ["Enfrento a situação, mesmo com consequências.",{justica:3,coragem:2}],
  ["Procuro provas e viro o jogo com inteligência.",{estrategia:3,justica:2}],
  ["Ajudo discretamente para não expor ninguém.",{empatia:2,controle:2,lealdade:1}],
  ["Avalio se existe uma maneira mais eficiente de agir.",{estrategia:2,independencia:2,controle:1}]]},
 {q:"Se sua história virasse uma HQ, qual seria o tema central?",a:[
  ["Superação e responsabilidade.",{coragem:2,empatia:2,justica:2}],
  ["Estratégia, mistério e escolhas difíceis.",{estrategia:3,controle:2}],
  ["Poder, conquista e deixar um legado.",{ambicao:3,independencia:1}],
  ["Lealdade, liberdade e proteger os meus.",{lealdade:3,independencia:1,empatia:1}]]},
 {"q":"Você recebe uma missão sem instruções claras. Como começa?","a":[["Mapeio riscos e monto um plano.",{"estrategia":3,"controle":1}],["Dou o primeiro passo e ajusto no caminho.",{"coragem":3,"justica":1}],["Defino um objetivo ambicioso e vou atrás.",{"ambicao":3,"independencia":1}],["Procuro saber quem será afetado pela missão.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual ambiente faz você render melhor?","a":[["Um lugar organizado, com tudo sob controle.",{"estrategia":3,"controle":1}],["Um cenário desafiador que exige coragem.",{"coragem":3,"justica":1}],["Um espaço livre para criar minhas próprias regras.",{"ambicao":3,"independencia":1}],["Um ambiente colaborativo em que todos se apoiam.",{"empatia":3,"lealdade":1}]]},
 {"q":"Quando um plano dá errado, você costuma...","a":[["Investigar a falha e redesenhar a estratégia.",{"estrategia":3,"controle":1}],["Agir rápido para conter o problema.",{"coragem":3,"justica":1}],["Transformar o contratempo em oportunidade.",{"ambicao":3,"independencia":1}],["Verificar primeiro se todos estão bem.",{"empatia":3,"lealdade":1}]]},
 {"q":"O que mais faz você respeitar alguém?","a":[["A inteligência e a capacidade de antecipar problemas.",{"estrategia":3,"controle":1}],["A coragem de enfrentar situações difíceis.",{"coragem":3,"justica":1}],["A determinação para conquistar objetivos.",{"ambicao":3,"independencia":1}],["A consideração que demonstra pelas pessoas.",{"empatia":3,"lealdade":1}]]},
 {"q":"Se pudesse dominar uma habilidade extraordinária, qual escolheria?","a":[["Enxergar padrões e prever consequências.",{"estrategia":3,"controle":1}],["Manter a calma e agir sob pressão.",{"coragem":3,"justica":1}],["Ter liberdade para seguir qualquer caminho.",{"ambicao":3,"independencia":1}],["Compreender profundamente o que os outros sentem.",{"empatia":3,"lealdade":1}]]},
 {"q":"Você descobre que uma regra importante é injusta. O que faz?","a":[["Procuro brechas e evidências para mudá-la.",{"estrategia":3,"controle":1}],["Enfrento abertamente quem a impõe.",{"coragem":3,"justica":1}],["Crio uma alternativa sem esperar autorização.",{"ambicao":3,"independencia":1}],["Organizo as pessoas prejudicadas para agir juntas.",{"empatia":3,"lealdade":1}]]},
 {"q":"Em uma discussão intensa, qual é sua tendência?","a":[["Escuto, separo fatos e argumento com lógica.",{"estrategia":3,"controle":1}],["Falo o que precisa ser dito, mesmo sob tensão.",{"coragem":3,"justica":1}],["Não aceito que ditem o que devo pensar.",{"ambicao":3,"independencia":1}],["Tento entender os lados e reduzir o conflito.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual risco você teria mais disposição para assumir?","a":[["Um risco calculado após muita preparação.",{"estrategia":3,"controle":1}],["Um risco imediato para proteger alguém.",{"coragem":3,"justica":1}],["Um risco alto em busca de uma grande conquista.",{"ambicao":3,"independencia":1}],["Um risco compartilhado com pessoas em quem confio.",{"empatia":3,"lealdade":1}]]},
 {"q":"O que você faz quando recebe uma crítica?","a":[["Analiso se existe algo útil nela.",{"estrategia":3,"controle":1}],["Respondo se sentir que estão sendo injustos.",{"coragem":3,"justica":1}],["Sigo meu caminho sem depender de aprovação.",{"ambicao":3,"independencia":1}],["Considero como minhas atitudes afetaram os outros.",{"empatia":3,"lealdade":1}]]},
 {"q":"Se liderasse uma equipe, o que seria prioridade?","a":[["Planejamento, clareza e execução.",{"estrategia":3,"controle":1}],["Dar exemplo e assumir a linha de frente.",{"coragem":3,"justica":1}],["Alcançar uma meta que parecia impossível.",{"ambicao":3,"independencia":1}],["Criar confiança e proteger a equipe.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual seria sua reação diante de um segredo perigoso?","a":[["Investigo antes de revelar qualquer coisa.",{"estrategia":3,"controle":1}],["Intervenho se alguém estiver em perigo.",{"coragem":3,"justica":1}],["Uso a informação para mudar o jogo.",{"ambicao":3,"independencia":1}],["Penso em quem pode ser ferido pela revelação.",{"empatia":3,"lealdade":1}]]},
 {"q":"O que mais te incomoda em outras pessoas?","a":[["A falta de lógica e de preparo.",{"estrategia":3,"controle":1}],["A covardia diante do que é certo.",{"coragem":3,"justica":1}],["A tentativa de controlar minhas escolhas.",{"ambicao":3,"independencia":1}],["A falta de consideração e lealdade.",{"empatia":3,"lealdade":1}]]},
 {"q":"Você precisa escolher um mentor. Quem escolheria?","a":[["Alguém experiente, analítico e disciplinado.",{"estrategia":3,"controle":1}],["Alguém que nunca recua diante do perigo.",{"coragem":3,"justica":1}],["Alguém ousado que desafia limites.",{"ambicao":3,"independencia":1}],["Alguém sábio que valoriza pessoas e vínculos.",{"empatia":3,"lealdade":1}]]},
 {"q":"Quando está sob pressão, o que te mantém de pé?","a":[["Ter um plano e entender o cenário.",{"estrategia":3,"controle":1}],["A vontade de não desistir.",{"coragem":3,"justica":1}],["A visão do que ainda quero conquistar.",{"ambicao":3,"independencia":1}],["Saber por quem ou pelo que estou lutando.",{"empatia":3,"lealdade":1}]]},
 {"q":"Se pudesse mudar uma coisa no mundo, qual seria seu método?","a":[["Reformar sistemas com inteligência e planejamento.",{"estrategia":3,"controle":1}],["Defender diretamente quem não consegue se defender.",{"coragem":3,"justica":1}],["Derrubar estruturas antigas e criar algo novo.",{"ambicao":3,"independencia":1}],["Fortalecer comunidades e reduzir o sofrimento.",{"empatia":3,"lealdade":1}]]},
 {"q":"Como você lida com autoridade?","a":[["Respeito competência, não apenas cargos.",{"estrategia":3,"controle":1}],["Questiono quando a autoridade coloca alguém em risco.",{"coragem":3,"justica":1}],["Prefiro autonomia e pouca interferência.",{"ambicao":3,"independencia":1}],["Valorizo líderes que cuidam do grupo.",{"empatia":3,"lealdade":1}]]},
 {"q":"Uma oportunidade única exige abandonar sua zona de conforto. Você...","a":[["Estudo as consequências antes de decidir.",{"estrategia":3,"controle":1}],["Aceito o desafio mesmo com medo.",{"coragem":3,"justica":1}],["Agarro a chance de chegar mais longe.",{"ambicao":3,"independencia":1}],["Converso com quem será impactado pela escolha.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual seria sua maior qualidade em uma situação de sobrevivência?","a":[["Improvisar soluções com os recursos disponíveis.",{"estrategia":3,"controle":1}],["Continuar avançando apesar do perigo.",{"coragem":3,"justica":1}],["Encontrar uma saída por conta própria.",{"ambicao":3,"independencia":1}],["Manter o grupo unido e ninguém para trás.",{"empatia":3,"lealdade":1}]]},
 {"q":"Você encontra alguém que pensa totalmente diferente de você. Como reage?","a":[["Tento compreender a lógica por trás da opinião.",{"estrategia":3,"controle":1}],["Defendo firmemente meus princípios.",{"coragem":3,"justica":1}],["Não preciso concordar para seguir meu próprio caminho.",{"ambicao":3,"independencia":1}],["Procuro pontos em comum e respeito as diferenças.",{"empatia":3,"lealdade":1}]]},
 {"q":"O que faria se tivesse poder suficiente para mudar tudo?","a":[["Criaria um plano sustentável e controlado.",{"estrategia":3,"controle":1}],["Agiria para impedir injustiças urgentes.",{"coragem":3,"justica":1}],["Construiria um legado que ninguém esqueceria.",{"ambicao":3,"independencia":1}],["Garantiria que o poder beneficiasse a todos.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual dessas derrotas seria mais difícil de aceitar?","a":[["Perder por não ter previsto algo.",{"estrategia":3,"controle":1}],["Falhar ao tentar proteger alguém.",{"coragem":3,"justica":1}],["Ser impedido de realizar meu potencial.",{"ambicao":3,"independencia":1}],["Decepcionar pessoas que confiaram em mim.",{"empatia":3,"lealdade":1}]]},
 {"q":"Quando precisa guardar algo importante, você...","a":[["Organizo informações e penso em cada detalhe.",{"estrategia":3,"controle":1}],["Assumo a responsabilidade sem hesitar.",{"coragem":3,"justica":1}],["Confio no meu próprio julgamento.",{"ambicao":3,"independencia":1}],["Preservo a confiança de quem me contou.",{"empatia":3,"lealdade":1}]]},
 {"q":"Como você gostaria de ser lembrado?","a":[["Como alguém brilhante e preparado.",{"estrategia":3,"controle":1}],["Como alguém corajoso que fez a diferença.",{"coragem":3,"justica":1}],["Como alguém que abriu o próprio caminho.",{"ambicao":3,"independencia":1}],["Como alguém que nunca abandonou os seus.",{"empatia":3,"lealdade":1}]]},
 {"q":"Em um conflito entre dois grupos, qual seria seu papel?","a":[["Encontrar a origem do conflito e negociar uma solução.",{"estrategia":3,"controle":1}],["Defender quem está em desvantagem.",{"coragem":3,"justica":1}],["Recusar os termos impostos e propor outro caminho.",{"ambicao":3,"independencia":1}],["Construir uma ponte para que voltem a confiar.",{"empatia":3,"lealdade":1}]]},
 {"q":"O que te motiva a continuar quando ninguém está olhando?","a":[["A vontade de fazer algo bem feito.",{"estrategia":3,"controle":1}],["A convicção de que desistir não é opção.",{"coragem":3,"justica":1}],["Meus objetivos e minha independência.",{"ambicao":3,"independencia":1}],["O compromisso com pessoas e valores importantes.",{"empatia":3,"lealdade":1}]]},
 {"q":"Você ganha acesso a recursos ilimitados. Qual seu primeiro passo?","a":[["Pesquisar e planejar como usar cada recurso.",{"estrategia":3,"controle":1}],["Resolver uma emergência que exige ação imediata.",{"coragem":3,"justica":1}],["Investir em um projeto grandioso e inovador.",{"ambicao":3,"independencia":1}],["Distribuir recursos onde possam ajudar mais pessoas.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual defeito você teria mais dificuldade em controlar?","a":[["Pensar demais antes de agir.",{"estrategia":3,"controle":1}],["Agir por impulso quando alguém está ameaçado.",{"coragem":3,"justica":1}],["Querer fazer tudo do meu jeito.",{"ambicao":3,"independencia":1}],["Assumir problemas de todo mundo.",{"empatia":3,"lealdade":1}]]},
 {"q":"Quando alguém próximo comete um erro grave, você...","a":[["Analiso o que aconteceu e como evitar de novo.",{"estrategia":3,"controle":1}],["Cobro responsabilidade diretamente.",{"coragem":3,"justica":1}],["Dou espaço e decido meus próprios limites.",{"ambicao":3,"independencia":1}],["Tento apoiar a pessoa sem ignorar o erro.",{"empatia":3,"lealdade":1}]]},
 {"q":"Você pode escolher uma vantagem para enfrentar o desconhecido. Qual seria?","a":[["Informação e capacidade de análise.",{"estrategia":3,"controle":1}],["Resistência para não recuar.",{"coragem":3,"justica":1}],["Liberdade para adaptar minhas decisões.",{"ambicao":3,"independencia":1}],["Uma equipe em que posso confiar.",{"empatia":3,"lealdade":1}]]},
 {"q":"O que significa ser forte para você?","a":[["Manter a clareza mesmo em situações caóticas.",{"estrategia":3,"controle":1}],["Enfrentar o medo e continuar.",{"coragem":3,"justica":1}],["Não permitir que outros controlem seu destino.",{"ambicao":3,"independencia":1}],["Proteger sem perder a humanidade.",{"empatia":3,"lealdade":1}]]},
 {"q":"Se percebesse que está no caminho errado, o que faria?","a":[["Reavaliaria os dados e corrigiria a rota.",{"estrategia":3,"controle":1}],["Admitiria o erro e enfrentaria as consequências.",{"coragem":3,"justica":1}],["Mudaria de direção sem ficar preso ao passado.",{"ambicao":3,"independencia":1}],["Conversaria com quem foi afetado pela decisão.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual seria sua estratégia em um jogo de poder?","a":[["Antecipar movimentos e agir nos bastidores.",{"estrategia":3,"controle":1}],["Ser firme e não ceder à intimidação.",{"coragem":3,"justica":1}],["Buscar independência e vantagem própria.",{"ambicao":3,"independencia":1}],["Formar alianças sólidas e proteger aliados.",{"empatia":3,"lealdade":1}]]},
 {"q":"Você prefere vencer de que maneira?","a":[["Com precisão e inteligência.",{"estrategia":3,"controle":1}],["Com coragem e persistência.",{"coragem":3,"justica":1}],["Superando limites e expectativas.",{"ambicao":3,"independencia":1}],["Sem sacrificar quem caminhou comigo.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual situação desperta seu senso de responsabilidade?","a":[["Um problema complexo que ninguém está resolvendo.",{"estrategia":3,"controle":1}],["Alguém vulnerável precisando de ajuda.",{"coragem":3,"justica":1}],["Uma chance de transformar uma situação estagnada.",{"ambicao":3,"independencia":1}],["Um compromisso assumido com pessoas importantes.",{"empatia":3,"lealdade":1}]]},
 {"q":"Se todos discordassem da sua decisão, você...","a":[["Explicaria os motivos e mostraria evidências.",{"estrategia":3,"controle":1}],["Manteria a posição se acreditasse ser o certo.",{"coragem":3,"justica":1}],["Assumiria o próprio caminho e as consequências.",{"ambicao":3,"independencia":1}],["Ouviria todos antes de decidir em definitivo.",{"empatia":3,"lealdade":1}]]},
 {"q":"O que você mais valoriza em uma parceria?","a":[["Competência e confiança profissional.",{"estrategia":3,"controle":1}],["Coragem para estar presente nos momentos difíceis.",{"coragem":3,"justica":1}],["Respeito ao espaço e à autonomia.",{"ambicao":3,"independencia":1}],["Lealdade e apoio mútuo.",{"empatia":3,"lealdade":1}]]},
 {"q":"Diante de uma ameaça maior que você, qual seria sua reação?","a":[["Descobriria uma fraqueza antes de enfrentá-la.",{"estrategia":3,"controle":1}],["Ficaria na linha de frente se fosse necessário.",{"coragem":3,"justica":1}],["Encontraria uma solução fora do padrão.",{"ambicao":3,"independencia":1}],["Reuniria aliados para ninguém enfrentar isso sozinho.",{"empatia":3,"lealdade":1}]]},
 {"q":"Qual tentação seria mais difícil de resistir?","a":[["Ter todas as respostas e controlar cada variável.",{"estrategia":3,"controle":1}],["Provar que sou capaz de vencer qualquer desafio.",{"coragem":3,"justica":1}],["Ter poder absoluto para decidir meu próprio destino.",{"ambicao":3,"independencia":1}],["Poder salvar todas as pessoas importantes para mim.",{"empatia":3,"lealdade":1}]]},
 {"q":"Quando pensa no futuro, o que mais importa?","a":[["Estar preparado para o que vier.",{"estrategia":3,"controle":1}],["Ter coragem para fazer o que precisa ser feito.",{"coragem":3,"justica":1}],["Conquistar liberdade e realizar grandes planos.",{"ambicao":3,"independencia":1}],["Construir uma vida em que as pessoas estejam bem.",{"empatia":3,"lealdade":1}]]},
 {"q":"No fim de uma grande jornada, o que faria tudo valer a pena?","a":[["Saber que cada escolha foi pensada com cuidado.",{"estrategia":3,"controle":1}],["Ter enfrentado o que parecia impossível.",{"coragem":3,"justica":1}],["Ter criado algo único e deixado minha marca.",{"ambicao":3,"independencia":1}],["Saber que não abandonei meus valores nem meus aliados.",{"empatia":3,"lealdade":1}]]}
];
const questionNuance = [["controle", "justica", "independencia", "lealdade"], ["empatia", "coragem", "independencia", "lealdade"], ["estrategia", "coragem", "ambicao", "empatia"], ["controle", "coragem", "ambicao", "lealdade"], ["estrategia", "justica", "ambicao", "empatia"], ["controle", "coragem", "independencia", "lealdade"], ["estrategia", "coragem", "ambicao", "empatia"], ["estrategia", "coragem", "independencia", "lealdade"], ["estrategia", "coragem", "independencia", "empatia"], ["controle", "justica", "ambicao", "empatia"], ["estrategia", "coragem", "ambicao", "lealdade"], ["controle", "estrategia", "independencia", "lealdade"], ["estrategia", "justica", "ambicao", "lealdade"], ["estrategia", "coragem", "independencia", "empatia"], ["controle", "coragem", "ambicao", "lealdade"], ["estrategia", "ambicao", "independencia", "empatia"], ["controle", "coragem", "ambicao", "empatia"], ["estrategia", "justica", "independencia", "lealdade"], ["estrategia", "coragem", "ambicao", "empatia"], ["controle", "coragem", "ambicao", "lealdade"], ["estrategia", "coragem", "independencia", "empatia"], ["estrategia", "coragem", "ambicao", "independencia"], ["estrategia", "coragem", "ambicao", "lealdade"], ["estrategia", "coragem", "ambicao", "empatia"], ["controle", "coragem", "independencia", "empatia"], ["estrategia", "coragem", "independencia", "lealdade"], ["estrategia", "coragem", "ambicao", "lealdade"], ["controle", "coragem", "ambicao", "empatia"], ["estrategia", "coragem", "ambicao", "empatia"], ["estrategia", "coragem", "ambicao", "lealdade"], ["estrategia", "coragem", "independencia", "empatia"], ["estrategia", "controle", "ambicao", "independencia"], ["estrategia", "coragem", "ambicao", "lealdade"], ["estrategia", "coragem", "ambicao", "empatia"], ["controle", "coragem", "independencia", "empatia"], ["estrategia", "coragem", "independencia", "lealdade"], ["estrategia", "coragem", "ambicao", "lealdade"], ["controle", "coragem", "ambicao", "empatia"], ["estrategia", "coragem", "ambicao", "empatia"], ["estrategia", "coragem", "ambicao", "lealdade"]];
const traitUse = Object.fromEntries(dimensions.map(d => [d, 0]));
for (const q of originalQuestions) for (const answer of q.a) for (const d of Object.keys(answer[1])) traitUse[d]++;
for (let qi=10; qi<originalQuestions.length; qi++) {
  originalQuestions[qi].a.forEach((answer, ai) => {
    const used = new Set(Object.keys(answer[1]));
    const preferred = questionNuance[qi-10].filter(d => !used.has(d));
    const candidates = preferred.length ? preferred : dimensions.filter(d => !used.has(d));
    candidates.sort((a, b) => traitUse[a] - traitUse[b] || dimensions.indexOf(a) - dimensions.indexOf(b));
    const trait = candidates[0];
    if (trait) { answer[1][trait] = (answer[1][trait] || 0) + 0.8; traitUse[trait]++; }
  });
}

import { starredQuestions } from "./starred-questions.js";
if (starredQuestions.length !== 40) throw new Error("O quiz precisa conter exatamente 40 perguntas especiais.");
export const questions = [];
let specialIndex = 0;
for (let index = 0; index < originalQuestions.length; index++) {
  questions.push(originalQuestions[index]);
  const targetSpecialCount = Math.floor((index + 1) * starredQuestions.length / originalQuestions.length);
  if (targetSpecialCount > specialIndex) questions.push(starredQuestions[specialIndex++]);
}
if (specialIndex !== 40 || questions.length !== 90) throw new Error("O quiz deve misturar 50 perguntas originais e 40 especiais.");

export { starredQuestions };
