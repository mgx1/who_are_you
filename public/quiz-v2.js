export const dimensions=["estrategia","coragem","ambicao","empatia","independencia","controle","lealdade","justica"];

export const originalQuestions = [
 {q:"Quando algo dá errado, o que você costuma fazer primeiro?",type:"complete",a:[
  ["Paro para entender o que aconteceu.",{estrategia:3,controle:2}],
  ["Tomo uma atitude e resolvo no caminho.",{coragem:3,independencia:1}],
  ["Chamo alguém de confiança para ajudar.",{lealdade:3,empatia:2}],
  ["Organizo o que é mais urgente.",{controle:2,justica:1,estrategia:1}]]},
 {q:"Antes de decidir algo importante, você pensa em como isso afeta outras pessoas?",type:"true-false",a:[
  ["Sim, quase sempre.",{empatia:2,justica:2,controle:1}],
  ["Não, foco no que preciso fazer.",{independencia:1,coragem:1}],
  ["Depende da situação.",{estrategia:1,controle:1,empatia:1}]]},
 {q:"O que mais te motiva?",type:"complete",a:[
  ["Conquistar objetivos difíceis.",{ambicao:3,coragem:1}],
  ["Descobrir como as coisas funcionam.",{estrategia:3,independencia:1}],
  ["Ajudar a vida de alguém a melhorar.",{empatia:3,justica:1}],
  ["Estar ao lado de quem é importante para mim.",{lealdade:3,empatia:1}]]},
 {q:"Você enfrentaria uma injustiça mesmo podendo perder algo importante?",type:"yes-no-maybe",a:[
  ["Sim, enfrentaria.",{coragem:2,justica:3}],
  ["Não, evitaria esse risco.",{controle:1,estrategia:1}],
  ["Talvez. Primeiro avaliaria os riscos.",{estrategia:2,justica:1,empatia:1}]]},
 {q:"Você prefere decidir por conta própria, mesmo que seja mais difícil?",type:"true-false",a:[
  ["Sim, gosto de ter autonomia.",{independencia:3,coragem:1}],
  ["Não, prefiro decidir junto com outras pessoas.",{lealdade:2,empatia:1}],
  ["Depende do que está em jogo.",{controle:1,estrategia:1,independencia:1}]]},
 {q:"Quando alguém quebra sua confiança, o que você faz?",type:"complete",a:[
  ["Me afasto e estabeleço limites.",{independencia:2,controle:2}],
  ["Tento entender o que aconteceu.",{empatia:2,estrategia:2}],
  ["Converso para ver se dá para resolver.",{lealdade:2,justica:2}],
  ["Encerro a relação se houver má-fé ou repetição.",{justica:2,controle:1}]]},
 {q:"Quando ninguém sabe o que fazer, você costuma assumir a liderança?",type:"yes-no-maybe",a:[
  ["Sim, tomo a frente.",{coragem:2,controle:2}],
  ["Não, prefiro apoiar alguém.",{empatia:1,lealdade:1}],
  ["Talvez. Depende da situação e das pessoas.",{estrategia:2,empatia:1}]]},
 {q:"Para você, o que é coragem?",type:"complete",a:[
  ["Agir mesmo com medo.",{coragem:3}],
  ["Saber a hora de recuar.",{controle:2,estrategia:1}],
  ["Proteger alguém, mesmo sendo difícil.",{coragem:2,lealdade:2}],
  ["Defender o que acredito sem desrespeitar ninguém.",{justica:2,independencia:1}]]},
 {q:"Vale a pena alcançar um grande objetivo se, para isso, você precisar deixar seus princípios de lado?",type:"true-false",a:[
  ["Não. Meus princípios vêm primeiro.",{justica:3,controle:1}],
  ["Sim, dependendo do objetivo.",{ambicao:2,independencia:1}],
  ["Depende do impacto e das alternativas.",{estrategia:2,justica:1}]]},
 {q:"Em um grupo, qual papel mais combina com você?",type:"complete",a:[
  ["A pessoa que planeja e percebe detalhes.",{estrategia:3,controle:1}],
  ["A pessoa que toma iniciativa.",{coragem:2,independencia:1}],
  ["A pessoa que une e escuta todo mundo.",{empatia:2,lealdade:2}],
  ["A pessoa que questiona se algo é justo.",{justica:3,coragem:1}]]},
 {q:"Você muda de opinião quando alguém apresenta bons argumentos?",type:"yes-no-maybe",a:[
  ["Sim, se fizer sentido.",{estrategia:2,controle:1}],
  ["Não, costumo manter minha posição.",{independencia:1,controle:1}],
  ["Talvez. Preciso analisar bem.",{estrategia:2,justica:1}]]},
 {q:"Se tivesse muito poder, o que faria primeiro?",type:"complete",a:[
  ["Resolver problemas que afetam muita gente.",{estrategia:2,justica:2}],
  ["Proteger quem não consegue se defender.",{empatia:2,coragem:2}],
  ["Construir algo grandioso e deixar minha marca.",{ambicao:3}],
  ["Garantir que ninguém controle minhas escolhas.",{independencia:3}]]},
 {q:"Você consegue reconhecer quando precisa da ajuda de outras pessoas?",type:"true-false",a:[
  ["Sim, ninguém resolve tudo sozinho.",{empatia:1,lealdade:2,controle:1}],
  ["Não, prefiro resolver por conta própria.",{independencia:2,ambicao:1}],
  ["Não sei, depende do problema.",{controle:1,estrategia:1}]]},
 {q:"Você perdoaria alguém que errou, reconheceu o erro e mudou de verdade?",type:"yes-no-maybe",a:[
  ["Sim, daria outra chance.",{empatia:2,lealdade:2}],
  ["Não, algumas coisas não têm volta.",{justica:2,controle:1}],
  ["Talvez. Depende do que aconteceu.",{justica:2,estrategia:1,empatia:1}]]},
 {q:"Sob pressão, o que pesa mais na sua decisão?",type:"complete",a:[
  ["Evitar problemas maiores no futuro.",{estrategia:3,controle:1}],
  ["Proteger quem está em perigo agora.",{coragem:2,empatia:2}],
  ["Manter minha liberdade de escolha.",{independencia:3}],
  ["Honrar o que prometi.",{lealdade:2,justica:1}]]},
 {q:"Você consegue ouvir uma crítica sem levar para o lado pessoal?",type:"true-false",a:[
  ["Sim, tento aproveitar o que for útil.",{controle:2,estrategia:1}],
  ["Não, geralmente me afeta.",{coragem:1,controle:-1}],
  ["Depende de quem está falando.",{empatia:1,controle:1}]]},
 {q:"Que tipo de marca você gostaria de deixar no mundo?",type:"complete",a:[
  ["Criar algo que continue ajudando as pessoas.",{estrategia:2,justica:2}],
  ["Inspirar outras pessoas a superar limites.",{coragem:2,ambicao:2}],
  ["Construir relações fortes e verdadeiras.",{lealdade:3,empatia:1}],
  ["Viver seguindo minhas próprias escolhas.",{independencia:3}]]},
 {q:"Você prefere falar uma verdade difícil ou evitar um conflito?",type:"yes-no-maybe",a:[
  ["Falo a verdade, mesmo sendo desconfortável.",{justica:2,coragem:1}],
  ["Prefiro evitar o conflito.",{empatia:1,controle:1}],
  ["Depende de quem pode ser prejudicado.",{empatia:2,estrategia:1,justica:1}]]},
 {q:"Quando você falha em algo importante, o que faz?",type:"complete",a:[
  ["Entendo meu erro e tento de outro jeito.",{estrategia:3,controle:1}],
  ["Tento de novo, mesmo frustrado.",{coragem:2,ambicao:1}],
  ["Peço ajuda e aprendo com os outros.",{lealdade:2,empatia:1}],
  ["Penso se ainda vale a pena continuar.",{independencia:2,controle:1}]]},
 {q:"Ser leal a alguém significa concordar com tudo que essa pessoa faz?",type:"true-false",a:[
  ["Não. Posso ser leal e discordar.",{justica:2,lealdade:1}],
  ["Sim. Lealdade é ficar do lado da pessoa.",{lealdade:2}],
  ["Depende da relação e da situação.",{lealdade:1,empatia:1}]]},
 {q:"Você abriria mão de reconhecimento para que seu grupo tivesse sucesso?",type:"yes-no-maybe",a:[
  ["Sim, o resultado do grupo importa mais.",{lealdade:2,empatia:1}],
  ["Não, também quero meu reconhecimento.",{ambicao:2,independencia:1}],
  ["Talvez. Depende do objetivo e do esforço de cada um.",{estrategia:1,justica:1,ambicao:1}]]},
 {q:"Qual dessas é sua maior qualidade?",type:"complete",a:[
  ["Perceber padrões e antecipar problemas.",{estrategia:3}],
  ["Não desistir diante das dificuldades.",{coragem:2,controle:1}],
  ["Entender as pessoas e criar confiança.",{empatia:2,lealdade:2}],
  ["Questionar regras e encontrar meu próprio caminho.",{independencia:2,justica:1}]]}
];

export const starredQuestions = [
 {q:"Seu grupo encontrou uma saída, mas alguém vulnerável ficaria para trás. O que você faz?",type:"complex",star:true,focus:"empatia",a:[
  ["Procuro um jeito de salvar essa pessoa sem colocar todos em risco.",{empatia:3,estrategia:2}],
  ["Enfrento a parte mais perigosa para tentar resgatá-la.",{coragem:3,empatia:2}],
  ["Organizo o grupo para tentar tirar todos dali.",{lealdade:2,estrategia:2,empatia:2}],
  ["Explico com sinceridade o que é possível fazer.",{controle:2,justica:2,estrategia:1}]]},
 {q:"Uma regra prejudica sempre as mesmas pessoas. Como você reage?",type:"complex",star:true,focus:"justica",a:[
  ["Questiono a regra e proponho uma mudança.",{justica:3,coragem:1}],
  ["Reúno provas antes de enfrentar quem decide.",{estrategia:3,justica:1}],
  ["Ajudo quem está sendo prejudicado enquanto busco uma solução.",{empatia:2,justica:2}],
  ["Procuro uma exceção que resolva o problema por enquanto.",{controle:2,estrategia:2}]]},
 {q:"Seu plano deu errado porque alguém da equipe fez algo diferente do combinado. O que você faz?",type:"complex",star:true,focus:"controle",a:[
  ["Entendo o motivo e reorganizo o plano.",{controle:2,estrategia:2,empatia:1}],
  ["Converso sobre responsabilidade e confiança.",{controle:2,justica:2}],
  ["Reconheço minha parte se não deixei tudo claro.",{controle:2,lealdade:2}],
  ["Escuto a pessoa antes de decidir o que fazer.",{empatia:2,controle:1,lealdade:1}]]},
 {q:"Você recebeu uma grande oportunidade, mas teria que abandonar um compromisso com pessoas que contam com você. O que pesa mais?",type:"complex",star:true,focus:"lealdade",a:[
  ["Cumpro o compromisso e procuro outra oportunidade.",{lealdade:3,justica:1}],
  ["Combino uma transição justa para ninguém ficar desamparado.",{lealdade:2,estrategia:2}],
  ["Escolho a oportunidade e assumo as consequências.",{ambicao:2,independencia:2}],
  ["Peço ajuda ao grupo para encontrar uma saída.",{lealdade:2,empatia:2}]]},
 {q:"Surge uma oportunidade que pode mudar sua vida, mas o risco é alto e pouco conhecido. O que você faz?",type:"complex",star:true,focus:"estrategia",a:[
  ["Busco informações e defino até onde posso arriscar.",{estrategia:3,controle:2}],
  ["Aceito, se valer a pena e eu tiver um plano de saída.",{ambicao:2,coragem:2,estrategia:1}],
  ["Espero até entender melhor os riscos.",{controle:2,estrategia:2}],
  ["Converso com quem também pode ser afetado.",{empatia:2,justica:1,estrategia:1}]]},
 {q:"Alguém quer escolher seu futuro dizendo que sabe o que é melhor para você. Como reage?",type:"complex",star:true,focus:"independencia",a:[
  ["Deixo claro que a decisão final é minha.",{independencia:3,controle:1}],
  ["Tento chegar a um acordo que respeite minha escolha.",{independencia:2,empatia:2}],
  ["Explico com fatos por que escolhi esse caminho.",{estrategia:2,independencia:1}],
  ["Aceito ajuda, desde que não tentem mandar em mim.",{independencia:1,lealdade:1,empatia:1}]]},
 {q:"Você vê um grupo intimidando alguém. Qual seria sua primeira atitude?",type:"complex",star:true,focus:"coragem",a:[
  ["Intervenho para tentar parar aquilo.",{coragem:3,justica:2}],
  ["Chamo ajuda e procuro um jeito seguro de agir.",{coragem:2,estrategia:2}],
  ["Fico ao lado da pessoa para ela não enfrentar isso sozinha.",{empatia:2,coragem:1,lealdade:1}],
  ["Registro o que aconteceu e procuro responsabilizar o grupo.",{justica:2,estrategia:2}]]},
 {q:"Você recebe recursos para tirar um projeto importante do papel. Por onde começa?",type:"complex",star:true,focus:"ambicao",a:[
  ["Defino uma meta grande e traço um plano.",{ambicao:3,estrategia:2}],
  ["Monto uma boa equipe e uma estrutura duradoura.",{lealdade:2,estrategia:1,ambicao:1}],
  ["Resolvo primeiro o problema mais urgente.",{justica:2,empatia:1,ambicao:1}],
  ["Deixo espaço para mudar de direção se necessário.",{independencia:2,controle:1,ambicao:1}]]}
];

export const questions = [];
let specialIndex = 0;
for (let index = 0; index < originalQuestions.length; index++) {
  questions.push(originalQuestions[index]);
  const targetSpecialCount = Math.floor((index + 1) * starredQuestions.length / originalQuestions.length);
  if (targetSpecialCount > specialIndex) questions.push(starredQuestions[specialIndex++]);
}
if (specialIndex !== 8 || questions.length !== 30) throw new Error("O teste deve conter exatamente 30 perguntas.");
