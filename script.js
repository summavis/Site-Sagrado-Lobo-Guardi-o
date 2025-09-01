const sections = document.querySelectorAll('.section');

sections.forEach((section, index) => {
  // index começa em 0, por isso somamos +1
  const bg = `url('./imgs/section${index + 1}.png')`;
  section.style.backgroundImage = bg;
});

const translations = {
  pt: {
    titulotxt: "Despertar, expandir, conectar e se transformar nos encantos da natureza.",
    frase1: "Convidamos você para a cerimônia na energia dos",
    frase2: "Ensinos da Floresta & Anjos e Arcanjos revelando a nós",
    frase3: "mistério da medicina, da vida e do florescer.",
    frase4: "Teremos uma convidada especial a rezadora Bruna Campos",
    frase5: "com seu rezo abrilhantando nosso espaço.",
    frase6: "Dois dias especiais de encontro com as medicinas da",
    frase7: "floresta, guiados pelo amor da Ayahuasca, firmeza do Rapé,",
    frase8: "despertar da Sananga, rezos e a energia sagrada que",
    frase9: "nos convida a florescer. Cada cerimônia é um chamado para olhar",
    frase10: "para dentro de si, liberar o que não serve mais e se",
    frase11: "reconectar com a sua essência.",
    section3_txt1: "Cerimônia na força da Chacrona e do Mariri, despertando, expandindo e ensinando os encantos da floresta, para que possamos entender o essencial. O respeito pelos ciclos da vida, a humildade para aprender, coragem para olhar para dentro de si e tomar a decisão para se reinventar e transformar. Teremos um encontro com a ancestralidade, trabalharemos o perdão e as curas profundas das nossas raízes, é um convite para sentir.",
    temas: "Temas que serão trabalhados:",
    topico1: "• Respeito pelos ciclos da vida",
    topico2: "• Humildade para aprender com a floresta",
    topico3: "• Coragem para olhar para dentro de si",
    topico4: "• Perdão e curas profundas nas raízes",
    convite: "Um convite para sentir e se transformar",
    section4_txt1: "Nesta cerimônia seremos guiados e amparados pela luz dos Anjos e Arcanjos. Forças divinas, mensageiros do Criador, que nos ajudam a despertar a coragem de olhar para dentro de nós, protegendo-nos e iluminando cada passo do caminho da nossa reforma íntima. Essa jornada é um convite para ressignificar medos, mágoas, vícios, traumas, dores antigas que até hoje ainda estão latentes e a sensação de desconexão. É um momento para liberar energias densas, fortalecer o coração, reencontrar a fé, despertar a compaixão e sentir o amparo divino. ",
    section4_txt2: "Neste dia teremos também às 14hrs: Trilha na mata + Aula de Yoga para preparar corpo e mente antes da cerimônia",
    temas2: "Temas que serão trabalhados:",
    topico21: "• Ressignificar medos, traumas e dores antigas",
    topico22: "• Liberação de energias densas",
    topico23: "• Fortalecimento da fé e da compaixão",
    topico24: "• Reconexão com o amparo divino",
    topico51: "Somos um espaço sagrado idealizado para você que busca",
    topico52: "um refúgio seguro e acolhedor para conexão, expansão,",
    topico53: "paz, desenvolvimento pessoal, espiritual e autoconhecimento",
    topico54: "através do caminho das medicinas da floresta.",
    topico55: "Aqui você tem espaço para se expressar, se conhecer",
    topico56: "com profundidade e transformar sentimentos e emoções",
    topico57: "que já não te definem, despertando para o seu",
    topico58: "eu mais puro e genuíno, tudo no seu tempo e no seu ritmo. ",
    topico59: "Aqui você encontrará:",
    topico510: "• Acolhimento e escuta ativa",
    topico511: "• Estrutura imersa na natureza",
    topico512: "• Presença, respeito e simplicidade",
    topico513: "Nosso propósito é ser canal da espiritualidade para abrir caminhos para o",
    topico514: "amor-próprio, a confiança na vida e a reconexão com o divino.",
    rodape1: "Se o chamado ressoou no seu coração, essa é a sua oportunidade de viver uma",
    rodape2: "experiência única de despertar e transformação.",
    rodape3: "Estamos te esperando, será uma alegria receber você em nosso espaço e servi-lo!",
    rodape4: "Localização: Estr. Maria Soares Pereira, 70 - Vila Rita Soares São Lourenço da Serra – SP – CEP: 06890-000",
    section6_txt1: "Acolhimento, amor e responsabilidade. Todo o trabalho realizado no Espaço Sagrado Lobo Guardião é firmado com amor, respeito e entrega, sob a liderança de Darci Araújo (@darciaraujojunior). Mais do que um guia, ele é um guardião da escuta atenta, alguém que acolhe cada ser com presença e verdade.",
    section6_txt2: "Sua condução com as medicinas da floresta é pautada na responsabilidade e na reverência, honrando a sabedoria ancestral e compreendendo que cada jornada é única. Ele sabe que o sagrado exige compromisso, paciência e calma, respeitando sempre o ritmo de cada um. Por isso, entrega-se de corpo e alma ao cuidado daqueles que chegam em busca de conexão consigo mesmos e com o divino.",
    section6_txt3: "Aqui, não há pressa. Não há julgamentos. Há escuta, compreensão e um olhar que enxerga além. O respeito pelo outro é a base desse caminho, e o amor, a força que sustenta cada passo.",
    section6_txt4: "Darci não caminha sozinho. Tudo é guiado e orientado pela espiritualidade, pelos guardiões que o acompanham e fortalecem sua missão. ",
    section6_txt5: "No Espaço Sagrado Lobo Guardião, cada encontro é um convite ao despertar, e cada pessoa que chega é acolhida como parte dessa grande família.",
    section6_txt6: "Aqui, servir é um ato de amor. E o amor, a essência de tudo.",
    ask1: "Preciso já ter tido experiência com as medicinas da floresta?",
    ask2: "Como é a triagem e quem não deve participar?",
    ask3: "O que levar e como me preparar?",
    ask4: "O que está incluso no valor?",
    ask5: "Posso participar apenas em um dos dias?",
    ask6: "Como funciona cancelamento e reembolso?",
    ask7: "Há suporte pós-cerimônia?",
    ask8: "Como faço para ficar hospedado no espaço após a cerimônia?",
    asw1: "Não. Nossas cerimônias acolhem tanto quem está tendo o primeiro contato quanto quem já tem uma caminhada com as medicinas. O mais importante é chegar com o coração aberto, respeito e intenção verdadeira de se conectar com o sagrado e consigo mesmo.",
    asw2: "Após entrar em contato com a nossa equipe você receberá uma ficha para ser preenchida, este é o nosso primeiro contato com você por esta ficha identificamos se você está apto para consagrar as medicinas em nosso espaço.",
    asw3: "Recomendamos roupas confortáveis, uma garrafa de água, itens de higiene pessoal, uma manta. Na preparação, indicamos evitar carne vermelha, álcool, substâncias ilícitas e excesso de estímulos nos dias anteriores, mantendo uma dieta mais leve e um estado de recolhimento e reflexão.",
    asw4: "O valor inclui toda a estrutura da cerimônia: acolhimento, preparo do espaço, acompanhamento da equipe durante toda a jornada, consagração da medicina, alimentação leve (quando incluso no formato), além do suporte espiritual e energético necessário para que você tenha uma vivência profunda e segura.",
    asw5: "Sim. Caso não seja possível estar presente em todos os dias da imersão, você pode escolher participar em apenas uma das cerimônias. No entanto, ressaltamos que a experiência completa potencializa ainda mais os processos, transformação e integração.",
    asw6: "Entendemos que imprevistos podem acontecer. Pedimos que comunique o quanto antes em caso de desistência (3 dias antes da cerimônia) em caso de desistência. Caso contrário, não realizamos o reembolso. ",
    asw7: "Sim. Nosso cuidado não termina com o fechamento da cerimônia. Oferecemos suporte para que você possa integrar os aprendizados e processos vividos. Você poderá contar com nossa equipe para orientações, partilhas e acompanhamento nesse momento de assimilação.",
    asw8: "O Espaço Sagrado Lobo Guardião conta com hospedagem que pode ser combinada no momento da inscrição. Ficar no espaço após a cerimônia é uma forma de prolongar o recolhimento e permitir que seu corpo e espírito integrem com mais calma tudo o que foi vivenciado.",
    slide1: "Muito obrigada, não tenho palavras nem gestos para demonstrar a gratidão que estou sentindo. Obrigada por ter cuidado de mim e me ajudado com o que eu precisava. Que a vida de vocês seja sempre leve e que o amor de vocês possa alcançar todas as almas que estão perdidas.",
    slide2: "Gratidão imensa por este espaço sagrado, um dos meus lugares de aconchego, onde amo estar. Aqui, sou acolhida com amor e carinho, encontro paz e renovação, e sigo nessa linda jornada de expansão, conhecimento e cura. Que essa medicina continue nos guiando com sabedoria e luz.",
    slide3: "Não tem explicação, que energia maravilhosa foi essa, estou me sentindo tão bem, gratidão a todos vocês.",
    slide4: "Gratidão profunda por esse ritual tão sagrado. A força veio intensa, mas cheia de cura, amor e verdade. Agradeço de coração ao Darci, à sagrada medicina e a toda a corrente que sustentou essa noite tão maravilhosa. Foi um momento de limpeza, reconexão e entrega. Que essa luz continue me guiando com sabedoria e firmeza no caminho da verdade. Gratidão.",
    slide5: "Ritual excelente, o famoso colocar os pingos nos 'is'. Dessa vez facilitou bastante a ida ao templo. Gratidão pelo apoio da casa e aos caroneiros e caroneiras.",
    slide6: "Gratidão a todos pelo lindo trabalho de ontem, de tanta força, amor e firmeza! amo vocês.",
    slide7: "Mais um ritual maravilhoso. Muitos ensinamentos. Ainda estou na força.",
    nome1: "Mariana",
    nome2: "Juliana",
    nome3: "Diego",
    nome4: "Jean",
    nome5: "Felipe",
    nome6: "Mayumi",
    nome7: "Ricardo",
    detalhes:"*Detalhes de valores e forma de pagamento, entre em contato."
  },



  en: {
    titulotxt: "Awaken, expand, connect, and transform into the charms of nature.",
    frase1: "We invite you to our ceremony in the energy of ",
    frase2: "the forest teachings & Angels and Archangels discovering the ",
    frase3: "mysteries of medicine, life, and blossoming. ",
    frase4: "We will have a special guest, prayer leader Bruna Campos, ",
    frase5: "with her prayers shining our space.",
    frase6: "Two special days of meetings with the medicines of ",
    frase7: "the forest, guided by the love of Ayahuasca, the firmness of Rapé, ",
    frase8: "the awakening of Sananga, prayers, and the sacred energy that ",
    frase9: "invites us to blossom. Each ceremony is a call to look ",
    frase10: "inside us, release what no longer serves, ",
    frase11: "and reconnect with your essence.",
    section3_txt1: "A ceremony in the power of Chacrona and Mariri, awakening, expanding, and teaching the charm of the forest, so that we can understand the essential. Respect for the cycles of life, humility to learn, courage to look within and make the decision to reinvent and transform ourselves. We will meet our ancestors, work on forgiveness and the deep healing of our roots. It is an invitation to feel.",
    temas: "Themes covered:",
    topico1: "• Respect for the cycles of life",
    topico2: "• Humility to learn from the forest",
    topico3: "• Courage to look within",
    topico4: "• Forgiveness and deep healing at the roots",
    convite: "An invitation to feel and transform",
    section4_txt1: "In this ceremony, we will be guided and supported by the light of the Angels and Archangels. Divine forces, messengers of the Creator, who help us awaken the courage to look within, protecting us and illuminating each step of our inner transformation. This journey is an invitation to reframe fears, hurts, addictions, traumas, old pains that are still latent today, and the feeling of disconnection. It is a moment to release dense energies, strengthen the heart, rediscover faith, awaken compassion, and feel divine support.",
    section4_txt2: "On this day we will also have at 2pm: Trail in the forest + Yoga class to prepare body and mind before the ceremony",
    temas2: "Themes covered:",
    topico21: "• Reframe fears, traumas, and old pains",
    topico22: "• Release of dense energies",
    topico23: "• Strengthen faith and compassion",
    topico24: "• Reconnect with divine support",
    topico51: "We are a sacred space designed for you who seek ",
    topico52: "a safe and welcoming refuge for connection, expansion, ",
    topico53: "peace, personal and spiritual development and self-knowledge ",
    topico54: "through the path of forest medicines.",
    topico55: "Here you have space to express yourself, get to know yourself ",
    topico56: "deeply and transform feelings and emotions ",
    topico57: "that no longer define you, awakening to your ",
    topico58: "purest and most genuine self, all in your own time and at your own rhythm.",
    topico59: "Here you will find:",
    topico510: "• Welcoming and active listening",
    topico511: "• Structure in the middle of nature",
    topico512: "• Presence, respect, and simplicity",
    topico513: "Our purpose is to be a channel of spirituality to open paths to ",
    topico514: "self-love, confidence in life and reconnection with the divine.",
    rodape1: "If the call resonated in your heart, this is your opportunity to live a",
    rodape2: "unique experience of awakening and transformation.",
    rodape3: "We are waiting for you, it will be a pleasure to welcome you to our space and serve you!",
    rodape4: "Location: Estr. Maria Soares Pereira, 70 - Itatuba São Lourenço da Serra – SP – CEP: 06890-000",
    section6_txt1: "Welcoming, love, and responsibility. All the work done at Espaço Sagrado Lobo Guardião is based on love, respect, and dedication, under the leadership of Darci Araújo (@darciaraujojunior). More than a guide, he is a guardian of attentive listening, someone who welcomes each one with presence and truth.",
    section6_txt2: "His approach to forest medicine is guided by responsibility and reverence, honoring ancestral wisdom and understanding that each journey is unique. He knows that the sacred requires commitment, patience, and calm, always respecting the time of each one. Therefore, he dedicates himself body and soul to caring for those who come seeking connection with themselves and the divine.",
    section6_txt3: "Here, there's no hurry. There's no judgment. There's listening, understanding, and a perspective that sees beyond. Respect for others is the foundation of this path, and love is the strength that sustains each step.",
    section6_txt4: "Darci doesn't walk alone. Everything is guided and oriented by spirituality, by the guardians who follow him and strengthen in his mission.",
    section6_txt5: "At Espaço Sagrado Lobo Guardião, each meeting is an invitation to awaken, and each person who arrives is welcomed as part of this big family.",
    section6_txt6: "Here, serve is an act of love. And love is the essence of everything.",
    ask1: "Do I need to have prior experience with forest medicines?",
    ask2: "What is the screening process like, and who shouldn't participate?",
    ask3: "What should I bring and how should I prepare?",
    ask4: "What's included in the price?",
    ask5: "When it is immersion, can I join in just one day?",
    ask6: "How do cancellations and refunds work?",
    ask7: "Is there support after the ceremony?",
    ask8: "How do I stay at the Espaço Sagrado Lobo Guardião after the ceremony?",
    asw1: "No. Our ceremonies welcome both those experiencing the medicines for the first time and those already familiar with them. The most important thing is to arrive with an open heart, respect, and a genuine intention to connect with the sacred and with yourself.",
    asw2: "After contacting our team, you'll receive a form to fill out. This is our first contact with you. This form will help us determine whether you're eligible to administer medications in our facility.",
    asw3: "We recommend comfortable and light-colored clothing, a bottle of water, toiletries, and a blanket. During preparation, we recommend avoiding red meat, alcohol, illicit substances, and excessive stimulation in the days leading up to the meeting. We recommend maintaining a light diet and maintaining a state of calm and reflection.",
    asw4: "The price includes the entire ceremony structure: welcome, space preparation, team support throughout the entire process, consecration of the medicine, light meals (when included in the schedule), as well as the spiritual and energetic support necessary for a deep and safe experience.",
    asw5: "Yes. If you can't attend all immersion days, you can choose to join in just one of the ceremonies. However, we emphasize that the complete experience further enhances the processes, transformation, and integration.",
    asw6: "We understand that unexpected events can occur. Please notify us as soon as possible (3 days before the ceremony) if you cancel. Otherwise, we will not issue a refund.",
    asw7: "Yes. Our care doesn't end with the ceremony. We offer support so you can integrate the lessons learned and the processes you've experienced. You can count on our team for guidance, sharing, and support during this time of assimilation.",
    asw8: "The Espaço Sagrado Lobo Guardião offers accommodations that can be arranged at the time of registration. Staying at the space after the ceremony is a way to prolong the retreat and allow your body and spirit to more calmly integrate everything you've experienced.",  
    slide1: "Thank you so much. I have no words or gestures to express the gratitude I’m feeling. Thank you for taking care of me and helping me with what I needed. May your lives always be light and may your love reach all lost souls.",
    slide2: "Immense gratitude for this sacred space, one of my comforting places, where I love to be. Here, I am welcomed with love and affection, I find peace and renewal, and I continue on this beautiful journey of expansion, knowledge, and healing. May this medicine continue to guide us with wisdom and light. ",
    slide3: "There's no explanation, what a wonderful energy that was, I'm feeling so good, gratitude to all of you.",
    slide4: "Deep gratitude for this sacred ritual. The power was intense, but full of healing, love, and truth. I sincerely thank Darci, the sacred medicine, and the entire chain that sustained this wonderful night. It was a moment of cleansing, reconnection, and surrender. May this light continue to guide me with wisdom and firmness on the path of truth. Gratitude. ",
    slide5: "Excellent ritual, the famous dotting the i's. This time it made going to the temple much easier. Thanks for the support of the house and the hitchhikers. ",
    slide6: "Thank you all for the beautiful work yesterday, with so much strength, love and determination! I love you all.",
    slide7: "Another wonderful ritual. Many lessons. I'm still in the mood.",
    nome1: "Mariana",
    nome2: "Juliana",
    nome3: "Diego",
    nome4: "Jean",
    nome5: "Felipe",
    nome6: "Mayumi",
    nome7: "Ricardo",
    detalhes:"*Details of values ​​and payment methods, get in contact"
  }
};


// dropdown
const items = document.querySelectorAll('.dropdown-item');

items.forEach(item => {
  const header = item.querySelector('.dropdown-header');

  header.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // Fecha todos
    items.forEach(i => i.classList.remove('active'));

    // Se o clicado não estava ativo, abre ele
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

const slider = document.getElementById('slider');
let slides = slider.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let visibleSlides = 4; // quantos aparecem ao mesmo tempo
let index = visibleSlides; // começa depois dos clones iniciais

// 🔹 Clona 4 itens do início e do fim
const firstClones = [];
const lastClones = [];

for (let i = 0; i < visibleSlides; i++) {
  firstClones.push(slides[i].cloneNode(true));
  lastClones.push(slides[slides.length - 1 - i].cloneNode(true));
}

// Adiciona no DOM
lastClones.reverse().forEach(clone => slider.insertBefore(clone, slides[0]));
firstClones.forEach(clone => slider.appendChild(clone));

slides = slider.querySelectorAll('.slide');
let slideWidth = slides[0].offsetWidth;

// posição inicial (já "pulando" os 4 clones iniciais)
slider.style.transform = `translateX(${-slideWidth * index}px)`;

function updateWidth() {
  slideWidth = slides[0].offsetWidth;
  slider.style.transition = "none";
  slider.style.transform = `translateX(${-slideWidth * index}px)`;
}
window.addEventListener("resize", updateWidth);

let isTransitioning = false;

function moveToIndex() {
  isTransitioning = true;
  slider.style.transition = "transform 0.5s ease";
  slider.style.transform = `translateX(${-slideWidth * index}px)`;
}

slider.addEventListener("transitionend", () => {
  isTransitioning = false;

  if (index >= slides.length - visibleSlides) {
    slider.style.transition = "none";
    index = visibleSlides;
    slider.style.transform = `translateX(${-slideWidth * index}px)`;
  }
  if (index < visibleSlides - 3) {
    slider.style.transition = "none";
    index = slides.length - (visibleSlides * 2);
    slider.style.transform = `translateX(${-slideWidth * index}px)`;
  }
});

function nextSlide() {
  if (isTransitioning) return; // bloqueia clique durante animação
  index++;
  moveToIndex();
}

function prevSlide() {
  if (isTransitioning) return;
  index--;
  moveToIndex();
}

slider.addEventListener("transitionend", () => {
  if (index >= slides.length - visibleSlides) {
    slider.style.transition = "none";
    index = visibleSlides;
    slider.style.transform = `translateX(${-slideWidth * index}px)`;
  }
  if (index < visibleSlides - 3) {
    slider.style.transition = "none";
    index = slides.length - (visibleSlides * 2);
    slider.style.transform = `translateX(${-slideWidth * index}px)`;
  }
});

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);



//slide 2

const slider2 = document.getElementById('slider2');
let slides2 = slider2.querySelectorAll('.slide');
const prevBtn2 = document.querySelector('.prev2');
const nextBtn2 = document.querySelector('.next2');

let visibleSlides2 = 4; // quantos aparecem ao mesmo tempo
let index2 = visibleSlides2; // começa depois dos clones iniciais

// 🔹 Clona 4 itens do início e do fim
const firstClones2 = [];
const lastClones2 = [];

for (let i = 0; i < visibleSlides2; i++) {
  firstClones2.push(slides2[i].cloneNode(true));
  lastClones2.push(slides2[slides2.length - 1 - i].cloneNode(true));
}

// Adiciona no DOM
lastClones2.reverse().forEach(clone => slider2.insertBefore(clone, slides2[0]));
firstClones2.forEach(clone => slider2.appendChild(clone));

slides2 = slider2.querySelectorAll('.slide');
let slideWidth2 = slides2[0].offsetWidth;

// posição inicial (já "pulando" os 4 clones iniciais)
slider2.style.transform = `translateX(${-slideWidth2 * index2}px)`;

function updateWidth2() {
  slideWidth2 = slides2[0].offsetWidth;
  slider2.style.transition = "none";
  slider2.style.transform = `translateX(${-slideWidth2 * index2}px)`;
}
window.addEventListener("resize", updateWidth2);

let isTransitioning2 = false;

function moveToIndex2() {
  isTransitioning2 = true;
  slider2.style.transition = "transform 0.5s ease";
  slider2.style.transform = `translateX(${-slideWidth2 * index2}px)`;
}

slider2.addEventListener("transitionend", () => {
  isTransitioning2 = false;

  if (index2 >= slides2.length - visibleSlides2) {
    slider2.style.transition = "none";
    index2 = visibleSlides2;
    slider2.style.transform = `translateX(${-slideWidth2 * index2}px)`;
  }
  if (index2 < visibleSlides2 - 3) {
    slider2.style.transition = "none";
    index2 = slides2.length - (visibleSlides2 * 2);
    slider2.style.transform = `translateX(${-slideWidth2 * index2}px)`;
  }
});

function nextSlide2() {
  if (isTransitioning2) return; // bloqueia clique durante animação
  index2++;
  moveToIndex2();
}

function prevSlide2() {
  if (isTransitioning2) return;
  index2--;
  moveToIndex2();
}

slider2.addEventListener("transitionend", () => {
  if (index2 >= slides2.length - visibleSlides2) {
    slider2.style.transition = "none";
    index2 = visibleSlides2;
    slider2.style.transform = `translateX(${-slideWidth2 * index2}px)`;
  }
  if (index2 < visibleSlides2 - 3) {
    slider2.style.transition = "none";
    index2 = slides2.length - (visibleSlides2 * 2);
    slider2.style.transform = `translateX(${-slideWidth2 * index2}px)`;
  }
});

nextBtn2.addEventListener("click", nextSlide2);
prevBtn2.addEventListener("click", prevSlide2);


function setLanguage(lang) {
  // Atualiza textos
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = translations[lang][key] || "";
  });

  // Atualiza somente imagens com a classe .change
  document.querySelectorAll("img.change").forEach(img => {
    const baseSrc = img.getAttribute("src").replace("_en", ""); // remove se já tiver
    if (lang === "en") {
      img.src = baseSrc.replace(/(\.[a-z]+)$/i, "_en$1"); // adiciona _en
    } else {
      img.src = baseSrc; // volta para padrão PT
    }
  });

  localStorage.setItem("lang", lang);
}

// Inicializa com idioma salvo ou PT
setLanguage("pt");

