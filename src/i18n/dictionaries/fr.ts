/**
 * French translations (default language).
 * Every text displayed on the site lives here or in src/config/site.ts.
 * ⚠️ Medical texts must be reviewed and approved by the doctor before publication.
 */
export const fr = {
  meta: {
    siteName: "Cabinet de gynécologie et d'obstétrique",
    home: {
      title: "Gynécologue obstétricienne {atCity}",
      description:
        "Cabinet de gynécologie et d'obstétrique {atCity} : consultations gynécologiques, suivi de grossesse, échographie, contraception et ménopause. Demandez votre rendez-vous en ligne.",
    },
    about: {
      title: "À propos — Gynécologue obstétricienne {atCity}",
      description:
        "Parcours, formation et approche du soin : découvrez la gynécologue obstétricienne qui vous accompagne à chaque étape de votre vie de femme {atCity}.",
    },
    services: {
      title: "Soins et consultations gynécologiques {atCity}",
      description:
        "Consultation gynécologique, suivi de grossesse, échographie, contraception, SOPK, ménopause, fertilité et dépistage {atCity}.",
    },
    appointment: {
      title: "Prendre rendez-vous — Gynécologue {atCity}",
      description:
        "Envoyez une demande de rendez-vous en ligne, par téléphone ou via WhatsApp. Le cabinet vous recontacte pour confirmer le créneau.",
    },
    contact: {
      title: "Contact et accès au cabinet — {cityName}",
      description: "Adresse, horaires, téléphone, WhatsApp et plan d'accès du cabinet de gynécologie {atCity}.",
    },
    legal: { title: "Mentions légales", description: "Mentions légales du site du cabinet." },
    privacy: {
      title: "Politique de confidentialité",
      description: "Comment le cabinet protège les données personnelles transmises via ce site.",
    },
    defaultCity: "Tunisie",
    atCity: "à {city}",
    atCountry: "en Tunisie",
  },

  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Soins",
    appointment: "Rendez-vous",
    contact: "Contact",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    skipToContent: "Aller au contenu",
    mainNavigation: "Navigation principale",
  },

  common: {
    bookAppointment: "Prendre rendez-vous",
    discoverServices: "Découvrir nos services",
    learnMore: "En savoir plus",
    call: "Appeler",
    callUs: "Appeler le cabinet",
    whatsapp: "WhatsApp",
    writeWhatsapp: "Écrire sur WhatsApp",
    email: "E-mail",
    phone: "Téléphone",
    address: "Adresse",
    openingHours: "Horaires d'ouverture",
    toConfirm: "À confirmer",
    closed: "Fermé",
    days: { monFri: "Lundi – Vendredi", sat: "Samedi", sun: "Dimanche" },
    directions: "Itinéraire",
    backHome: "Retour à l'accueil",
    language: "Langue",
    switchTo: "Version arabe",
    loading: "Chargement…",
    placeholderPhoto: "Portrait à venir",
    emergency: {
      title: "Urgence médicale ?",
      text: "Ce site n'est pas un service d'urgence. En cas d'urgence, appelez le SAMU (190) ou rendez-vous au service des urgences le plus proche.",
    },
  },

  home: {
    hero: {
      eyebrow: "Gynécologie · Obstétrique",
      title: "Votre santé féminine mérite une attention particulière.",
      description:
        "Un cabinet à taille humaine où chaque femme est accueillie avec écoute, douceur et rigueur médicale — de l'adolescence à la ménopause, en passant par la grossesse.",
      badges: ["Écoute attentive", "Confidentialité", "Suivi personnalisé"],
    },
    intro: {
      eyebrow: "Notre approche",
      title: "Une médecine attentive, à l'écoute de chaque femme",
      paragraphs: [
        "Consulter une gynécologue est un moment qui demande de la confiance. Au cabinet, nous prenons le temps d'écouter, d'expliquer et de répondre à vos questions, sans jugement.",
        "Chaque consultation est adaptée à votre histoire, à vos besoins et à votre rythme, dans le respect absolu de votre intimité et du secret médical.",
      ],
      pillars: [
        { title: "Écoute", text: "Un temps d'échange réel pour comprendre vos besoins." },
        { title: "Personnalisation", text: "Un suivi pensé pour vous, à chaque étape de la vie." },
        { title: "Confidentialité", text: "Le secret médical et votre intimité, toujours respectés." },
        { title: "Expertise", text: "Une pratique rigoureuse, fondée sur les recommandations médicales." },
      ],
    },
    services: {
      eyebrow: "Soins & consultations",
      title: "Un accompagnement à chaque étape de votre vie",
      description:
        "Du suivi gynécologique de routine à l'accompagnement de la grossesse, découvrez les principales consultations proposées au cabinet.",
      cta: "Voir tous les soins",
    },
    about: {
      eyebrow: "Votre médecin",
      cta: "Découvrir son parcours",
      yearsLabel: "ans d'expérience",
    },
    why: {
      eyebrow: "Pourquoi nous choisir",
      title: "Un cabinet pensé pour votre sérénité",
      items: [
        {
          title: "Une prise en charge personnalisée",
          text: "Chaque femme est unique : le suivi est construit autour de votre situation, de vos priorités et de vos questions.",
        },
        {
          title: "La patiente au centre",
          text: "Vous êtes informée à chaque étape, les décisions sont prises avec vous, à votre rythme.",
        },
        {
          title: "Une expertise médicale",
          text: "Une pratique fondée sur la formation continue et les recommandations médicales actuelles.",
        },
        {
          title: "Écoute et disponibilité",
          text: "Un accueil bienveillant et un temps de consultation consacré à vos préoccupations.",
        },
        {
          title: "Respect de la vie privée",
          text: "Un cadre discret, le secret médical et la protection de vos données personnelles.",
        },
      ],
    },
    appointment: {
      eyebrow: "Rendez-vous",
      title: "Prenez rendez-vous en toute simplicité",
      description:
        "Envoyez une demande en ligne en moins de deux minutes, ou contactez directement le cabinet par téléphone ou WhatsApp.",
      note: "Votre rendez-vous est confirmé uniquement après le retour du cabinet.",
    },
    testimonials: {
      eyebrow: "Témoignages",
      title: "Elles nous ont fait confiance",
      note: "Témoignages publiés avec l'accord écrit des patientes.",
    },
    location: {
      eyebrow: "Accès",
      title: "Le cabinet",
      description: "Retrouvez l'adresse, les horaires et les moyens de nous joindre.",
    },
  },

  about: {
    eyebrow: "À propos",
    intro:
      "Gynécologue obstétricienne, elle accompagne les femmes à chaque étape de leur vie, avec une conviction : une bonne médecine commence par une écoute attentive.",
    bioTitle: "Biographie",
    educationTitle: "Formation",
    certificationsTitle: "Diplômes & certifications",
    experienceTitle: "Expérience professionnelle",
    philosophyEyebrow: "Philosophie de soin",
    philosophyTitle: "Soigner avec rigueur, accompagner avec bienveillance",
    philosophy: [
      {
        title: "Prendre le temps",
        text: "Chaque consultation laisse la place à vos questions. Comprendre ce que vous vivez est la première étape du soin.",
      },
      {
        title: "Expliquer clairement",
        text: "Examens, résultats, options : tout est expliqué simplement afin que vous puissiez décider en connaissance de cause.",
      },
      {
        title: "Respecter votre intimité",
        text: "Pudeur, consentement et confidentialité guident chaque examen et chaque échange.",
      },
      {
        title: "Vous accompagner dans la durée",
        text: "Un suivi cohérent, de l'adolescence à la ménopause, avec une même attention.",
      },
    ],
    ctaTitle: "Envie d'échanger lors d'une consultation ?",
    ctaText: "Envoyez une demande de rendez-vous : le cabinet vous recontactera pour convenir d'un créneau.",
  },

  services: {
    eyebrow: "Soins & consultations",
    title: "Des soins gynécologiques et obstétricaux complets",
    intro:
      "Voici les consultations proposées au cabinet. Chaque prise en charge est adaptée à votre situation après un échange approfondi avec le médecin.",
    disclaimer:
      "Ces informations sont générales et ne remplacent pas une consultation médicale. Seul un examen permet d'établir un diagnostic et une prise en charge adaptés.",
    questionTitle: "Vous ne trouvez pas votre motif de consultation ?",
    questionText: "Contactez le cabinet : nous vous orienterons vers la consultation la plus adaptée.",
    items: {
      gynecology: {
        title: "Consultation gynécologique",
        short: "Un suivi régulier pour prendre soin de votre santé intime, à tout âge.",
        details:
          "La consultation de gynécologie permet de faire le point sur votre santé, de répondre à vos questions et de réaliser, si nécessaire, un examen clinique. C'est aussi le moment d'aborder sans tabou les gênes ou symptômes que vous pouvez ressentir.",
      },
      pregnancy: {
        title: "Suivi de grossesse",
        short: "Un accompagnement attentif tout au long de votre grossesse.",
        details:
          "Du premier rendez-vous jusqu'à l'accouchement, les consultations prénatales permettent de suivre l'évolution de la grossesse, de prescrire les examens recommandés et de répondre à vos interrogations.",
      },
      obstetrics: {
        title: "Obstétrique",
        short: "La préparation et l'accompagnement de la naissance.",
        details:
          "La prise en charge obstétricale comprend la préparation de l'accouchement, l'information sur son déroulement et l'organisation de la naissance en lien avec l'établissement choisi.",
      },
      ultrasound: {
        title: "Échographie",
        short: "Des échographies gynécologiques et obstétricales réalisées au cabinet.",
        details:
          "L'échographie est un examen indolore qui permet d'observer l'utérus, les ovaires ou le développement du bébé pendant la grossesse. Ses résultats vous sont expliqués à l'issue de l'examen.",
      },
      contraception: {
        title: "Contraception",
        short: "Des conseils pour choisir la contraception qui vous convient.",
        details:
          "Pilule, dispositif intra-utérin (stérilet), implant ou autres méthodes : la consultation permet de présenter les différentes options et de choisir ensemble la plus adaptée à votre santé et à votre mode de vie.",
      },
      menstrual: {
        title: "Troubles du cycle menstruel",
        short: "Règles douloureuses, abondantes ou irrégulières : parlons-en.",
        details:
          "Des règles douloureuses, abondantes ou irrégulières ne doivent pas être banalisées. Une consultation permet d'en rechercher la cause et de proposer une prise en charge adaptée.",
      },
      pcos: {
        title: "Syndrome des ovaires polykystiques (SOPK)",
        short: "Diagnostic et accompagnement du SOPK au quotidien.",
        details:
          "Le SOPK peut se manifester par des cycles irréguliers, une acné ou une pilosité excessive. Le suivi vise à confirmer le diagnostic et à proposer une prise en charge personnalisée selon vos symptômes et vos projets.",
      },
      menopause: {
        title: "Ménopause",
        short: "Vivre sereinement la ménopause et la période qui la précède.",
        details:
          "Bouffées de chaleur, troubles du sommeil, changements de l'humeur : la consultation permet d'évaluer vos symptômes et d'envisager ensemble les solutions possibles, ainsi que la prévention adaptée à cette période.",
      },
      fertility: {
        title: "Consultation de fertilité",
        short: "Un premier bilan et une orientation lorsque la grossesse se fait attendre.",
        details:
          "Lorsque la grossesse tarde à venir, une consultation permet de faire un premier bilan, de prescrire les examens utiles et, si nécessaire, d'orienter le couple vers une prise en charge spécialisée.",
      },
      screening: {
        title: "Prévention et dépistage",
        short: "Frottis, bilans et examens de dépistage recommandés.",
        details:
          "Le dépistage régulier, notamment du cancer du col de l'utérus par frottis, fait partie du suivi gynécologique. La consultation permet de faire le point sur les examens recommandés selon votre âge.",
      },
      breast: {
        title: "Santé du sein",
        short: "Examen des seins et orientation vers les examens d'imagerie.",
        details:
          "L'examen clinique des seins fait partie du suivi gynécologique. Il permet d'évaluer toute anomalie ressentie et, si besoin, de prescrire une échographie ou une mammographie.",
      },
      postpartum: {
        title: "Suivi post-partum",
        short: "Prendre soin de vous après la naissance de votre enfant.",
        details:
          "La consultation après l'accouchement permet de vérifier votre récupération, d'aborder la contraception, la rééducation et toutes les questions qui accompagnent les premières semaines avec bébé.",
      },
    },
  },

  appointment: {
    eyebrow: "Rendez-vous",
    title: "Demander un rendez-vous",
    intro:
      "Remplissez ce formulaire et le cabinet vous recontactera pour vous proposer un créneau. Vous pouvez aussi nous joindre directement par téléphone ou WhatsApp.",
    requestNoticeTitle: "Il s'agit d'une demande de rendez-vous",
    requestNotice:
      "Votre rendez-vous n'est confirmé qu'après l'appel ou le message du cabinet. Les créneaux indiqués sont des préférences.",
    alternativesTitle: "Autres moyens de prendre rendez-vous",
    alternatives: {
      call: "Par téléphone",
      callText: "Pendant les horaires d'ouverture du cabinet.",
      whatsapp: "Par WhatsApp",
      whatsappText: "Envoyez-nous un message, nous vous répondrons rapidement.",
      visit: "Au cabinet",
    },
    whatsappMessage: "Bonjour, je souhaiterais prendre un rendez-vous au cabinet.",
    form: {
      title: "Votre demande",
      fullName: "Nom et prénom",
      fullNamePlaceholder: "Ex. : Amira Ben Salah",
      phone: "Numéro de téléphone",
      phonePlaceholder: "Ex. : 20 123 456",
      email: "E-mail",
      emailPlaceholder: "vous@exemple.com",
      optional: "facultatif",
      date: "Date souhaitée",
      time: "Moment de la journée",
      timeOptions: {
        morning: "Matin",
        midday: "Midi",
        afternoon: "Après-midi",
        any: "Pas de préférence",
      },
      type: "Motif de consultation",
      typePlaceholder: "Choisissez un motif",
      typeOther: "Autre motif",
      message: "Message",
      messagePlaceholder: "Une précision pratique sur vos disponibilités, par exemple.",
      sensitiveWarning:
        "Merci de ne pas indiquer d'informations médicales détaillées : vous pourrez en parler en toute confidentialité lors de la consultation.",
      consent:
        "J'accepte que mes coordonnées soient utilisées par le cabinet uniquement pour me recontacter au sujet de ma demande.",
      privacyLink: "Politique de confidentialité",
      submit: "Envoyer ma demande",
      submitting: "Envoi en cours…",
      required: "Champs obligatoires",
      fixErrors: "Merci de corriger les champs signalés.",
      success: {
        title: "Votre demande a bien été envoyée",
        text: "Merci. Le cabinet vous recontactera dans les meilleurs délais pour confirmer votre rendez-vous. Votre rendez-vous n'est pas encore confirmé.",
        again: "Envoyer une autre demande",
      },
      error: {
        title: "L'envoi n'a pas abouti",
        text: "Une erreur est survenue. Merci de réessayer dans quelques instants ou de contacter directement le cabinet par téléphone ou WhatsApp.",
        rateLimited: "Trop de demandes envoyées. Merci de patienter quelques minutes avant de réessayer.",
      },
    },
  },

  contact: {
    eyebrow: "Contact",
    title: "Nous contacter",
    intro:
      "Une question pratique, une information sur les consultations ? Contactez le cabinet par le moyen qui vous convient le mieux.",
    detailsTitle: "Coordonnées",
    mapTitle: "Plan d'accès",
    mapPending: "La carte s'affichera dès que l'adresse du cabinet sera renseignée.",
    mapIframeTitle: "Carte Google Maps du cabinet",
    form: {
      title: "Écrire au cabinet",
      intro: "Pour une demande de rendez-vous, utilisez de préférence le formulaire dédié.",
      fullName: "Nom et prénom",
      phone: "Téléphone",
      email: "E-mail",
      contactHint: "Indiquez au moins un téléphone ou un e-mail.",
      subject: "Objet",
      subjectPlaceholder: "Ex. : Information sur les horaires",
      message: "Message",
      messagePlaceholder: "Votre message…",
      submit: "Envoyer le message",
      success: {
        title: "Message envoyé",
        text: "Merci pour votre message. Le cabinet vous répondra dans les meilleurs délais.",
        again: "Écrire un autre message",
      },
    },
  },

  validation: {
    required: "Ce champ est obligatoire.",
    nameShort: "Merci d'indiquer votre nom complet.",
    phoneInvalid: "Numéro invalide. Exemple : 20 123 456 ou +216 20 123 456.",
    emailInvalid: "Adresse e-mail invalide.",
    datePast: "Merci de choisir une date à partir d'aujourd'hui.",
    dateInvalid: "Date invalide.",
    consentRequired: "Votre accord est nécessaire pour traiter votre demande.",
    tooLong: "Ce texte est trop long.",
    choiceInvalid: "Merci de choisir une option dans la liste.",
    contactRequired: "Indiquez un téléphone ou un e-mail.",
  },

  testimonials: { empty: "" },

  footer: {
    tagline: "Un accompagnement attentif et confidentiel de la santé des femmes, à chaque étape de la vie.",
    navigation: "Navigation",
    contact: "Contact",
    hours: "Horaires",
    legal: "Informations",
    legalNotice: "Mentions légales",
    privacy: "Politique de confidentialité",
    rights: "Tous droits réservés.",
    followUs: "Suivez-nous",
    medicalNotice:
      "Les informations de ce site sont fournies à titre informatif et ne remplacent pas une consultation médicale.",
  },

  legal: {
    title: "Mentions légales",
    updated: "Dernière mise à jour : [date à compléter]",
    sections: [
      {
        title: "Éditeur du site",
        body: [
          "Le présent site est édité par {doctor}, {title}.",
          "Adresse : {address}. Téléphone : {phone}. E-mail : {email}.",
          "Inscription au Conseil national de l'Ordre des médecins de Tunisie : {registration}.",
        ],
      },
      {
        title: "Hébergement",
        body: ["Hébergeur : {host}."],
      },
      {
        title: "Nature des informations",
        body: [
          "Les contenus de ce site sont fournis à titre informatif. Ils ne constituent pas un avis médical et ne remplacent en aucun cas une consultation.",
          "Ce site n'est pas un service d'urgence. En cas d'urgence, appelez le SAMU (190) ou rendez-vous au service des urgences le plus proche.",
        ],
      },
      {
        title: "Propriété intellectuelle",
        body: [
          "L'ensemble des contenus (textes, visuels, logo) est protégé. Toute reproduction sans autorisation préalable est interdite.",
        ],
      },
    ],
  },

  privacy: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : [date à compléter]",
    intro:
      "La protection de vos données personnelles et le respect du secret médical sont au cœur de notre pratique. Cette page explique quelles données sont collectées via ce site et comment elles sont utilisées, conformément à la loi organique n° 2004-63 relative à la protection des données à caractère personnel.",
    sections: [
      {
        title: "Données collectées",
        body: [
          "Via les formulaires, nous collectons uniquement : nom et prénom, numéro de téléphone, adresse e-mail (facultative), date et moment souhaités, motif général de consultation et un éventuel message court.",
          "Nous ne demandons aucun antécédent médical ni information de santé détaillée via ce site. Merci de ne pas en transmettre : ces informations seront abordées en consultation.",
        ],
      },
      {
        title: "Finalité",
        body: [
          "Ces données sont utilisées exclusivement pour vous recontacter et organiser votre rendez-vous. Elles ne sont ni vendues, ni cédées, ni utilisées à des fins publicitaires.",
        ],
      },
      {
        title: "Durée de conservation",
        body: [
          "Les demandes reçues via le site sont supprimées une fois traitées, et au plus tard [durée à définir] après leur réception.",
        ],
      },
      {
        title: "Sécurité",
        body: [
          "Les échanges avec le site sont chiffrés (HTTPS). Les données des formulaires ne figurent jamais dans les adresses des pages ni dans des outils de mesure d'audience.",
        ],
      },
      {
        title: "Cookies",
        body: [
          "Ce site utilise uniquement un cookie technique mémorisant la langue choisie. Aucun cookie publicitaire ou de suivi n'est utilisé. La carte Google Maps, lorsqu'elle est affichée, est soumise à la politique de confidentialité de Google.",
        ],
      },
      {
        title: "Vos droits",
        body: [
          "Vous pouvez demander l'accès, la rectification ou la suppression de vos données en contactant le cabinet : {email}.",
        ],
      },
    ],
  },

  notFound: {
    title: "Page introuvable",
    text: "La page que vous recherchez n'existe pas ou a été déplacée.",
  },
};
