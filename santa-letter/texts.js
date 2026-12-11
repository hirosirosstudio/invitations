// All letter wording, in English, Spanish and French. Placeholders: {name} {age} {town} {deeds} {wish} {pet}
window.TEXTS = {
  en: {
    label: 'English',
    header: 'From the Desk of Santa Claus · North Pole',
    dear: ['Dear {name},','Dear {name},','Dear {name},'],
    deeds: [
      'been kind to your family and friends',
      'helped around the house',
      'worked hard at school',
      'shared with others',
      'been brave when things were hard',
      'used your very best manners',
      'been a loving big brother or sister',
      'been gentle and kind to animals'
    ],
    and: ' and ',
    wish: 'I heard that you wished for {wish}. My elves are already busy in the workshop!',
    agePhrase: ['Keep being the wonderful person you are.', 'Keep being the wonderful {age}-year-old you are.'],
    styles: {
      warm: { label: 'Proud & warm', body: "Ho ho ho! Greetings from the North Pole! The elves and I have been watching all year long, and I am so proud of you. This year you have {deeds}. That is exactly what makes the Nice List shine!\n\n{wishline}\n\n{agephrase} Mrs. Claus sends her love, and the reindeer can't wait to fly over {town} on Christmas Eve. Remember to get a good night's sleep so I can visit!", close: 'With love and Christmas magic,' },
      magic: { label: 'Magical & fun', body: "Something magical just happened at the North Pole: your name glowed bright gold on my Nice List! Rudolph's nose blinked twice when he saw it. This year you have {deeds}, and the elves cheered so loudly that the snow slid right off the workshop roof!\n\n{wishline}\n\nOn Christmas Eve the reindeer and I will zoom across the sky to {town}. Leave a carrot out for the reindeer, they love a little snack after a long flight!", close: 'Merry Christmas and big hugs,' },
      short: { label: 'Short & sweet', body: "Merry Christmas from the North Pole! I wanted you to know that you are on my Nice List this year. I am so proud of you, because you have {deeds}.\n\n{wishline}\n\nSee you on Christmas Eve!", close: 'Love,' }
    },
    townDefault: 'your house',
    ps: ['P.S. Rudolph says hi!', "P.S. Don't forget the cookies and milk!", 'P.S. Be extra good to your family this week!', 'P.S. {pet} is on the Nice List too!'],
    sign: 'Santa Claus',
    date: d => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    cert: { title: 'Official Nice List Certificate', certify: 'This certifies that', reason: 'has officially been placed on Santa\'s Nice List for kindness, helpfulness and a great big heart all year long.', issued: 'Issued at the North Pole on {date}', s1: 'Santa Claus', s1l: 'Santa Claus', s2: 'Jingle', s2l: 'Head Elf' },
    env: { special: 'Special Delivery', to: 'To:', from: ['Santa Claus', "Santa's Workshop", '1 Candy Cane Lane', 'North Pole'], post: 'NORTH POLE', postDate: 'DEC 24', airmail: 'BY REINDEER AIRMAIL', fold: 'fold', glue: 'glue' },
    tag: { to: 'To:', from: 'From:', santa: 'Santa' }
  },
  es: {
    label: 'Español',
    header: 'Desde el escritorio de Papá Noel · Polo Norte',
    dear: ['Querido {name}:','Querida {name}:','Querido/a {name}:'],
    deeds: [
      'sido amable con tu familia y tus amigos',
      'ayudado en casa',
      'trabajado mucho en el colegio',
      'compartido con los demás',
      'sido valiente cuando las cosas eran difíciles',
      'usado tus mejores modales',
      'cuidado con cariño a tus hermanos',
      'tratado con cariño a los animales'
    ],
    and: ' y ',
    wish: 'Me han contado que deseas {wish}. ¡Mis duendes ya están trabajando en el taller!',
    agePhrase: ['Sigue siendo así de especial.', 'Sigue siendo así de especial a tus {age} años.'],
    styles: {
      warm: { label: 'Cariñoso', body: '¡Jo, jo, jo! ¡Saludos desde el Polo Norte! Los duendes y yo te hemos estado observando todo el año y estoy muy orgulloso de ti. Este año has {deeds}. ¡Eso es justo lo que hace brillar la Lista de Niños Buenos!\n\n{wishline}\n\n{agephrase} Mamá Noel te manda un abrazo y los renos están deseando volar sobre {town} en Nochebuena. ¡Recuerda dormir bien para que pueda visitarte!', close: 'Con cariño y magia navideña,' },
      magic: { label: 'Mágico', body: '¡Algo mágico acaba de pasar en el Polo Norte: tu nombre brilló en dorado en mi Lista de Niños Buenos! La nariz de Rudolph parpadeó dos veces al verlo. Este año has {deeds}, ¡y los duendes aplaudieron tan fuerte que la nieve se cayó del tejado del taller!\n\n{wishline}\n\nEn Nochebuena los renos y yo cruzaremos el cielo hasta {town}. ¡Deja una zanahoria para los renos, les encanta merendar después de un vuelo tan largo!', close: '¡Feliz Navidad y un abrazo enorme!' },
      short: { label: 'Corto', body: '¡Feliz Navidad desde el Polo Norte! Quería contarte que este año estás en mi Lista de Niños Buenos. Estoy muy orgulloso de ti, porque has {deeds}.\n\n{wishline}\n\n¡Nos vemos en Nochebuena!', close: 'Con cariño,' }
    },
    townDefault: 'tu casa',
    ps: ['P.D. ¡Rudolph te manda saludos!', 'P.D. ¡No olvides las galletas y la leche!', 'P.D. ¡Pórtate extra bien con tu familia esta semana!', 'P.D. ¡{pet} también está en la Lista de Niños Buenos!'],
    sign: 'Papá Noel',
    date: d => d.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }),
    cert: { title: 'Certificado Oficial de la Lista de Niños Buenos', certify: 'Se certifica que', reason: 'ha entrado oficialmente en la Lista de Niños Buenos de Papá Noel por su bondad, su ayuda y su gran corazón durante todo el año.', issued: 'Expedido en el Polo Norte el {date}', s1: 'Papá Noel', s1l: 'Papá Noel', s2: 'Cascabel', s2l: 'Duende Jefe' },
    env: { special: 'Entrega Especial', to: 'Para:', from: ['Papá Noel', 'Taller de Papá Noel', 'Calle del Bastón de Caramelo, 1', 'Polo Norte'], post: 'POLO NORTE', postDate: '24 DIC', airmail: 'CORREO AÉREO POR RENO', fold: 'doblar', glue: 'pegar' },
    tag: { to: 'Para:', from: 'De:', santa: 'Papá Noel' }
  },
  fr: {
    label: 'Français',
    header: 'Du bureau du Père Noël · Pôle Nord',
    dear: ['Cher {name},','Chère {name},','Cher/Chère {name},'],
    deeds: [
      'fait preuve de gentillesse envers ta famille et tes amis',
      'aidé à la maison',
      'beaucoup travaillé à l\'école',
      'partagé avec les autres',
      'fait preuve de courage dans les moments difficiles',
      'toujours dit s\'il te plaît et merci',
      'pris soin de tes frères et sœurs',
      'pris soin des animaux avec douceur'
    ],
    and: ' et ',
    wish: 'On m\'a dit que tu rêvais de {wish}. Mes lutins travaillent déjà très dur à l\'atelier !',
    agePhrase: ['Continue à être toi-même, avec ton grand cœur.', 'À {age} ans, tu as déjà un cœur immense : continue comme ça !'],
    styles: {
      warm: { label: 'Tendre', body: 'Oh oh oh ! Bonjour du Pôle Nord ! Les lutins et moi avons veillé sur toi toute l\'année, et je suis très fier de toi. Cette année, tu as {deeds}. C\'est exactement ce qui fait briller la Liste des Enfants Sages !\n\n{wishline}\n\n{agephrase} La Mère Noël t\'embrasse, et les rennes ont hâte de survoler {town} le soir de Noël. N\'oublie pas de bien dormir pour que je puisse passer !', close: 'Avec tout mon amour et la magie de Noël,' },
      magic: { label: 'Magique', body: 'Quelque chose de magique vient de se passer au Pôle Nord : ton nom s\'est mis à briller en or sur ma Liste des Enfants Sages ! Le nez de Rudolph a clignoté deux fois en le voyant. Cette année, tu as {deeds}, et les lutins ont applaudi si fort que la neige a glissé du toit de l\'atelier !\n\n{wishline}\n\nLe soir de Noël, les rennes et moi traverserons le ciel jusqu\'à {town}. Laisse une carotte pour les rennes, ils adorent grignoter après un long voyage !', close: 'Joyeux Noël et gros câlins,' },
      short: { label: 'Court', body: 'Joyeux Noël du Pôle Nord ! Je voulais te dire que tu es sur ma Liste des Enfants Sages cette année. Je suis très fier de toi, car tu as {deeds}.\n\n{wishline}\n\nÀ très bientôt, le soir de Noël !', close: 'Bisous,' }
    },
    townDefault: 'ta maison',
    ps: ['P.S. Rudolph te fait un coucou !', 'P.S. N\'oublie pas les biscuits et le lait !', 'P.S. Sois encore plus attentionné·e avec ta famille cette semaine !', 'P.S. {pet} est aussi sur la Liste des Enfants Sages !'],
    sign: 'Père Noël',
    date: d => d.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }),
    cert: { title: 'Certificat Officiel de la Liste des Enfants Sages', certify: 'Nous certifions que', reason: 'fait officiellement partie de la Liste des Enfants Sages du Père Noël pour sa gentillesse, son aide et son grand cœur tout au long de l\'année.', issued: 'Délivré au Pôle Nord le {date}', s1: 'Père Noël', s1l: 'Père Noël', s2: 'Grelot', s2l: 'Chef des Lutins' },
    env: { special: 'Livraison Spéciale', to: 'Pour :', from: ['Père Noël', 'Atelier du Père Noël', '1 rue des Sucres d\'Orge', 'Pôle Nord'], post: 'PÔLE NORD', postDate: '24 DÉC', airmail: 'PAR AVION-RENNE', fold: 'plier', glue: 'coller' },
    tag: { to: 'Pour :', from: 'De :', santa: 'Père Noël' }
  }
};
