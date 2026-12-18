export const dimensions=["estrategia","coragem","ambicao","empatia","independencia","controle","lealdade","justica"];

export const originalQuestions = [
 {q:"Complete: Quando algo sai do controle, eu...",type:"complete",a:[
  ["paro, observo e procuro entender o que aconteceu.",{estrategia:3,controle:2}],
  ["ajo logo e ajusto o caminho durante a ação.",{coragem:3,independencia:1}],
  ["procuro alguém de confiança para resolver em conjunto.",{lealdade:3,empatia:2}],
  ["reorganizo as prioridades para reduzir os danos.",{controle:2,justica:1,estrategia:1}]]},
 {q:"Verdadeiro ou falso: antes de tomar uma decisão importante, costumo pensar nas consequências para outras pessoas.",type:"true-false",a:[
  ["Verdadeiro",{empatia:2,justica:2,controle:1}],
  ["Falso",{independencia:1,coragem:1}],
  ["Depende muito da situação",{estrategia:1,controle:1,empatia:1}]]},
 {q:"Complete: O que mais me move é...",type:"complete",a:[
  ["alcançar objetivos que pareciam distantes.",{ambicao:3,coragem:1}],
  ["entender como as coisas realmente funcionam.",{estrategia:3,independencia:1}],
  ["fazer diferença na vida de alguém.",{empatia:3,justica:1}],
  ["ser fiel a quem caminhou comigo.",{lealdade:3,empatia:1}]]},
 {q:"Sim, não ou talvez: você enfrentaria uma situação injusta mesmo sabendo que poderia perder algo importante?",type:"yes-no-maybe",a:[
  ["Sim",{coragem:2,justica:3}],
  ["Não",{controle:1,estrategia:1}],
  ["Talvez — eu avaliaria os riscos e quem seria afetado.",{estrategia:2,justica:1,empatia:1}]]},
 {q:"Verdadeiro ou falso: prefiro ter autonomia, mesmo que isso torne o caminho mais difícil.",type:"true-false",a:[
  ["Verdadeiro",{independencia:3,coragem:1}],
  ["Falso",{lealdade:2,empatia:1}],
  ["Depende do que está em jogo",{controle:1,estrategia:1,independencia:1}]]},
 {q:"Complete: Quando alguém quebra minha confiança, eu...",type:"complete",a:[
  ["me afasto e reconstruo meus limites.",{independencia:2,controle:2}],
  ["tento entender o motivo antes de decidir.",{empatia:2,estrategia:2}],
  ["converso e vejo se existe reparação possível.",{lealdade:2,justica:2}],
  ["encerro a relação se houver repetição ou má-fé.",{justica:2,controle:1}]]},
 {q:"Sim, não ou talvez: você costuma assumir a liderança quando ninguém sabe o que fazer?",type:"yes-no-maybe",a:[
  ["Sim",{coragem:2,controle:2}],
  ["Não",{empatia:1,lealdade:1}],
  ["Talvez — depende de quem está envolvido e do que precisa ser feito.",{estrategia:2,empatia:1}]]},
 {q:"Complete: Para mim, coragem é...",type:"complete",a:[
  ["agir mesmo sentindo medo.",{coragem:3}],
  ["reconhecer quando é melhor recuar.",{controle:2,estrategia:1}],
  ["proteger alguém mesmo quando é difícil.",{coragem:2,lealdade:2}],
  ["defender uma convicção sem desrespeitar os outros.",{justica:2,independencia:1}]]},
 {q:"Verdadeiro ou falso: alcançar um grande objetivo não vale a pena se eu precisar abandonar meus princípios.",type:"true-false",a:[
  ["Verdadeiro",{justica:3,controle:1}],
  ["Falso",{ambicao:2,independencia:1}],
  ["Depende do impacto e das alternativas",{estrategia:2,justica:1}]]},
 {q:"Complete: Em um grupo, normalmente sou quem...",type:"complete",a:[
  ["planeja e percebe detalhes que passaram despercebidos.",{estrategia:3,controle:1}],
  ["toma iniciativa quando surge um problema.",{coragem:2,independencia:1}],
  ["mantém as pessoas unidas e ouvidas.",{empatia:2,lealdade:2}],
  ["questiona se a decisão está sendo justa.",{justica:3,coragem:1}]]},
 {q:"Sim, não ou talvez: você consegue mudar de opinião quando surgem evidências melhores?",type:"yes-no-maybe",a:[
  ["Sim",{estrategia:2,controle:1}],
  ["Não",{independencia:1,controle:1}],
  ["Talvez — preciso entender bem as evidências.",{estrategia:2,justica:1}]]},
 {q:"Complete: Se eu tivesse muito poder, minha prioridade seria...",type:"complete",a:[
  ["resolver problemas estruturais e duradouros.",{estrategia:2,justica:2}],
  ["proteger quem não consegue se defender.",{empatia:2,coragem:2}],
  ["construir algo grande e deixar minha marca.",{ambicao:3}],
  ["garantir que ninguém controle meu destino.",{independencia:3}]]},
 {q:"Verdadeiro ou falso: às vezes é necessário admitir que não posso resolver tudo sozinho.",type:"true-false",a:[
  ["Verdadeiro",{empatia:1,lealdade:2,controle:1}],
  ["Falso",{independencia:2,ambicao:1}],
  ["Não sei",{controle:1,estrategia:1}]]},
 {q:"Sim, não ou talvez: você perdoaria alguém que errou, reconheceu o dano e realmente mudou?",type:"yes-no-maybe",a:[
  ["Sim",{empatia:2,lealdade:2}],
  ["Não",{justica:2,controle:1}],
  ["Talvez — depende da gravidade e da mudança demonstrada.",{justica:2,estrategia:1,empatia:1}]]},
 {q:"Complete: Quando preciso escolher sob pressão, valorizo mais...",type:"complete",a:[
  ["a decisão que evita consequências piores no futuro.",{estrategia:3,controle:1}],
  ["a atitude que protege quem está em risco agora.",{coragem:2,empatia:2}],
  ["a opção que preserva minha liberdade de escolha.",{independencia:3}],
  ["a solução que respeita meus compromissos.",{lealdade:2,justica:1}]]},
 {q:"Verdadeiro ou falso: consigo separar uma crítica válida de um ataque pessoal.",type:"true-false",a:[
  ["Verdadeiro",{controle:2,estrategia:1}],
  ["Falso",{coragem:1,controle:-1}],
  ["Depende de quem está falando",{empatia:1,controle:1}]]},
 {q:"Complete: O tipo de legado que eu gostaria de deixar é...",type:"complete",a:[
  ["ter criado soluções que continuem ajudando.",{estrategia:2,justica:2}],
  ["ter inspirado pessoas a superar limites.",{coragem:2,ambicao:2}],
  ["ter construído relações de confiança.",{lealdade:3,empatia:1}],
  ["ter vivido de acordo com minhas próprias escolhas.",{independencia:3}]]},
 {q:"Sim, não ou talvez: você prefere dizer uma verdade desconfortável a manter uma paz baseada em omissão?",type:"yes-no-maybe",a:[
  ["Sim",{justica:2,coragem:1}],
  ["Não",{empatia:1,controle:1}],
  ["Talvez — depende de quem pode ser prejudicado.",{empatia:2,estrategia:1,justica:1}]]},
 {q:"Complete: Quando falho em algo importante, eu...",type:"complete",a:[
  ["analiso o erro e preparo uma nova estratégia.",{estrategia:3,controle:1}],
  ["tento novamente, mesmo frustrado.",{coragem:2,ambicao:1}],
  ["peço ajuda e aprendo com outras pessoas.",{lealdade:2,empatia:1}],
  ["reavalio se esse objetivo ainda faz sentido.",{independencia:2,controle:1}]]},
 {q:"Verdadeiro ou falso: lealdade não significa concordar com tudo que alguém faz.",type:"true-false",a:[
  ["Verdadeiro",{justica:2,lealdade:1}],
  ["Falso",{lealdade:2}],
  ["Depende do vínculo",{lealdade:1,empatia:1}]]},
 {q:"Sim, não ou talvez: você aceitaria abrir mão de reconhecimento pessoal para que o grupo tivesse sucesso?",type:"yes-no-maybe",a:[
  ["Sim",{lealdade:2,empatia:1}],
  ["Não",{ambicao:2,independencia:1}],
  ["Talvez — depende do objetivo e da contribuição de cada um.",{estrategia:1,justica:1,ambicao:1}]]},
 {q:"Complete: Minha maior força costuma ser...",type:"complete",a:[
  ["enxergar padrões e antecipar problemas.",{estrategia:3}],
  ["continuar mesmo diante de dificuldades.",{coragem:2,controle:1}],
  ["entender pessoas e criar confiança.",{empatia:2,lealdade:2}],
  ["questionar regras e encontrar meu próprio caminho.",{independencia:2,justica:1}]]}
];

export const starredQuestions = [
 {q:"Uma equipe encontra uma saída, mas ela exige deixar uma pessoa vulnerável para trás. O que você faz?",type:"complex",star:true,focus:"empatia",a:[
  ["Procuro uma alternativa que permita proteger a pessoa sem colocar todos em risco desnecessário.",{empatia:3,estrategia:2}],
  ["Assumo a parte mais perigosa para abrir uma oportunidade de resgate.",{coragem:3,empatia:2}],
  ["Organizo a equipe e distribuo funções para tentar salvar todos.",{lealdade:2,estrategia:2,empatia:2}],
  ["Avalio os fatos e explico com transparência o limite real da situação.",{controle:2,justica:2,estrategia:1}]]},
 {q:"Você descobre que uma regra importante prejudica sempre as mesmas pessoas, embora tenha sido criada para ajudar a maioria. Qual caminho escolhe?",type:"complex",star:true,focus:"justica",a:[
  ["Questiono a regra e proponho uma mudança com critérios claros.",{justica:3,coragem:1}],
  ["Reúno relatos e evidências antes de confrontar quem decide.",{estrategia:3,justica:1}],
  ["Ajudo diretamente as pessoas afetadas enquanto busco uma solução maior.",{empatia:2,justica:2}],
  ["Procuro uma exceção temporária sem abandonar o objetivo da regra.",{controle:2,estrategia:2}]]},
 {q:"Seu plano falhou porque alguém da equipe tomou uma decisão diferente da combinada. Como reage?",type:"complex",star:true,focus:"controle",a:[
  ["Entendo o que levou à decisão e reorganizo o plano.",{controle:2,estrategia:2,empatia:1}],
  ["Converso com firmeza sobre responsabilidade e confiança.",{controle:2,justica:2}],
  ["Assumo minha parte se o plano não estava claro.",{controle:2,lealdade:2}],
  ["Dou espaço para a pessoa explicar antes de decidir os próximos passos.",{empatia:2,controle:1,lealdade:1}]]},
 {q:"Você pode alcançar uma conquista pessoal importante, mas isso exige abandonar um compromisso assumido com pessoas que dependem de você. O que pesa mais?",type:"complex",star:true,focus:"lealdade",a:[
  ["Cumpro o compromisso e procuro outra oportunidade.",{lealdade:3,justica:1}],
  ["Negocio uma transição justa para não deixar ninguém desamparado.",{lealdade:2,estrategia:2}],
  ["Escolho a conquista, mas assumo as consequências com honestidade.",{ambicao:2,independencia:2}],
  ["Peço ajuda ao grupo para encontrar uma solução compartilhada.",{lealdade:2,empatia:2}]]},
 {q:"Uma oportunidade pode mudar sua vida, mas envolve um risco alto e pouco conhecido. Como decide?",type:"complex",star:true,focus:"estrategia",a:[
  ["Investigo o que ainda não sei e estabeleço limites para o risco.",{estrategia:3,controle:2}],
  ["Aceito se o objetivo for importante e houver um plano de saída.",{ambicao:2,coragem:2,estrategia:1}],
  ["Recuso até que existam informações suficientes.",{controle:2,estrategia:2}],
  ["Converso com pessoas afetadas antes de decidir.",{empatia:2,justica:1,estrategia:1}]]},
 {q:"Alguém tenta escolher seu futuro por você, alegando que sabe o que é melhor. Como responde?",type:"complex",star:true,focus:"independencia",a:[
  ["Deixo claro que a decisão final é minha, ouvindo argumentos sem ceder a pressão.",{independencia:3,controle:1}],
  ["Busco um acordo que respeite minha autonomia e a preocupação da pessoa.",{independencia:2,empatia:2}],
  ["Mostro com fatos por que minha escolha faz sentido.",{estrategia:2,independencia:1}],
  ["Aceito ajuda se ela vier como apoio, não como imposição.",{independencia:1,lealdade:1,empatia:1}]]},
 {q:"Você vê alguém sendo intimidado por um grupo maior. Qual é sua primeira atitude?",type:"complex",star:true,focus:"coragem",a:[
  ["Intervenho diretamente para interromper a intimidação.",{coragem:3,justica:2}],
  ["Chamo apoio e crio uma forma segura de intervir.",{coragem:2,estrategia:2}],
  ["Aproximo-me da pessoa e garanto que ela não fique sozinha.",{empatia:2,coragem:1,lealdade:1}],
  ["Registro o que acontece e procuro quem possa responsabilizar o grupo.",{justica:2,estrategia:2}]]},
 {q:"Você recebe recursos para realizar um projeto que considera importante. O que faz primeiro?",type:"complex",star:true,focus:"ambicao",a:[
  ["Defino uma meta ousada e um plano para alcançá-la.",{ambicao:3,estrategia:2}],
  ["Invisto em pessoas e estrutura para o projeto durar.",{lealdade:2,estrategia:1,ambicao:1}],
  ["Prioritizo a necessidade mais urgente e mensurável.",{justica:2,empatia:1,ambicao:1}],
  ["Preservo flexibilidade para mudar o rumo quando aprender mais.",{independencia:2,controle:1,ambicao:1}]]}
];

export const questions = [];
let specialIndex = 0;
for (let index = 0; index < originalQuestions.length; index++) {
  questions.push(originalQuestions[index]);
  const targetSpecialCount = Math.floor((index + 1) * starredQuestions.length / originalQuestions.length);
  if (targetSpecialCount > specialIndex) questions.push(starredQuestions[specialIndex++]);
}
if (specialIndex !== 8 || questions.length !== 30) throw new Error("O teste deve conter exatamente 30 perguntas.");
