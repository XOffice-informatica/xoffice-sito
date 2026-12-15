/* Dati del sito XOffice: progetti e prodotti.
   Fonti: xoffice.it (testi, foto, store) e schede pubbliche di X Office su Archilovers/Edilportale (luoghi, anni, ruoli). */
(function () {
  var CDN = 'https://cdn.prod.website-files.com/6a1853452d2385822d4c030f/6a1853452d2385822d4c0';
  var SHOP = 'https://cdn.prod.website-files.com/6a1853452d2385822d4c030d/6a1853452d2385822d4c0';
  var AL = 'https://www.archilovers.com/projects/';
  var ALI = function (ids) { return ids.map(function (i) { return 'https://cdn.archilovers.com/projects/' + i + '.jpg'; }); };

  /* ===== LAVORA CON NOI =====
     Interruttore della sezione. Metti false per nascondere tutti i link alla pagina (menu e footer).
     Per rimuoverla del tutto: metti false e cancella il file lavora-con-noi.html. */
  var CAREERS = true;
  var JOBS_EMAIL = 'jobs@xoffice.it';

  window.XO = {
    careers: CAREERS, jobsEmail: JOBS_EMAIL,
    shop: { shippingFlat: 15, freeShippingFrom: 195, maxQty: 20 },
    cdn: CDN,
    video: {
      hero: { poster: 'img/xo-hero.jpg', mp4: 'https://cdn.prod.website-files.com/6a0c05f90da6def503ea5c31%2F6a17052acfcb6c4d6d9b2b5b_Video%20presentazione%20XOffice%20sito%20%281%29_mp4.mp4', webm: 'https://cdn.prod.website-files.com/6a0c05f90da6def503ea5c31%2F6a17052acfcb6c4d6d9b2b5b_Video%20presentazione%20XOffice%20sito%20%281%29_webm.webm' },
      company: { poster: 'img/xo-company.jpg', mp4: 'https://cdn.prod.website-files.com/6a1853452d2385822d4c030f%2F6a185bde5f82cad90b827f34_Video%20XO%20Company_mp4.mp4', webm: 'https://cdn.prod.website-files.com/6a1853452d2385822d4c030f%2F6a185bde5f82cad90b827f34_Video%20XO%20Company_webm.webm' },
      about: { poster: 'https://cdn.prod.website-files.com/6a0c05f90da6def503ea5c31%2F6a0c07d569412da14d2b5d58_bg_poster.0000000.jpg', mp4: 'https://cdn.prod.website-files.com/6a0c05f90da6def503ea5c31%2F6a0c07d569412da14d2b5d58_bg_mp4.mp4', webm: 'https://cdn.prod.website-files.com/6a0c05f90da6def503ea5c31%2F6a0c07d569412da14d2b5d58_bg_webm.webm' }
    },
    hub: [CDN + '340_XOHub.jpg', CDN + '388_1-24.avif', CDN + '387_1-18.avif', CDN + '385_1-39.avif'],
    founders: { mb: CDN + '389_1-54.avif', jk: CDN + '39a_Xoffice-Maxxi--242.jpg' },

    projects: [
      {
        id: 'palombini', n: '01', name: 'Caffetteria Palombini', sub: 'al MAXXI', place: 'Roma', year: '2025',
        sector: 'Bar e ristorazione', role: 'Interior design',
        img: 'img/pr-palombini.jpg', gallery: ALI(["9ffd1afb-918d-4d65-80aa-198a2e14c85d", "cc1d2d3d-0293-4660-8a47-f70dad1775e9", "6085404b-1ec0-408e-80fe-13fb1a47ab6c", "0c7b315c-6691-4540-bd57-c26a1a237b83", "dd3ab900-e6f3-4089-aba6-187545c829d8"]),
        lead: 'La caffetteria del MAXXI, il Museo nazionale delle arti del XXI secolo, gestita da Palombini.',
        text: 'Un locale aperto al pubblico dentro uno dei musei di architettura contemporanea più noti in Italia. XOffice ne ha curato l’interior design: un ambiente luminoso, in dialogo con gli spazi del museo, pensato per un uso intenso durante tutta la giornata.',
        src: AL + '340915/caffetteria-palombini-al-maxxi.html'
      },
      {
        id: 'dior', n: '02', name: 'Dior', sub: 'Parigi', place: 'Parigi', year: '2024',
        sector: 'Retail & luxury', role: 'General contractor',
        img: CDN + '35e_DiorParigi%2024.jpg', gallery: ALI(["b4d57364-edbe-42c8-834a-71591a427bc5", "a886c585-9091-4a8e-b711-0aac8b9a5cae", "fc6ad2e7-9b6a-4c26-b6f9-24c5950101bc", "0a5717fa-65a5-4ee5-84f3-cc726b8e7b85", "742d6966-7219-4a32-98fa-3a0ccf640abd", "9a8d32ee-c674-4620-b2f1-826637a98f19", "82f8772d-3e9f-477f-aaab-85822bdf0231", "f626c02c-5c47-4409-9e2e-24b23e1e8666", "e55529bf-854b-46e4-9e01-d7cfe5f43160", "97a514c6-9543-4a8a-8aa4-810b55ce6f90", "023ed607-6df8-4589-a1a6-91d6c432a74e", "b0e28c56-adb0-4128-ab06-dc7d7d095cd5"]),
        lead: 'Per la maison francese XOffice ha lavorato come general contractor, a Parigi e in diverse città italiane.',
        text: 'L’intervento parigino del 2024 è uno dei progetti che XOffice ha seguito per Dior: tra le schede pubbliche dello studio compaiono anche un precedente intervento a Parigi e i progetti di Milano e Padova del 2023.',
        also: ['Dior · Parigi · 2023', 'Dior · Milano · 2023', 'Dior · Padova · 2023'],
        src: AL + '340913/dior.html'
      },
      {
        id: 'fendi', n: '03', name: 'Fendi', sub: 'Roma', place: 'Roma', year: '2016',
        sector: 'Retail & luxury', role: 'Fornitura e realizzazione',
        img: 'img/pr-fendi.jpg', gallery: ALI(["0f88a067-8d9a-4fc5-9de8-1b90222bd656", "b8595f28-9af6-4060-9842-c5d36d1e8a00", "11946f14-85d2-4d15-bea0-13bbbed7e79b", "433c112a-7cff-4dc3-bacc-aee11a2e8cea", "f86f7f3d-ed36-4eeb-a54e-83d6e3c85bbf", "dd31ce63-a170-4a11-803d-19f4373cb4b8", "e8dd43a7-a725-47c0-9de7-3d132e9596cb", "4612b5f7-ef8f-49a2-944a-1e8fc24268b7"]),
        lead: 'La sede centrale della maison romana, nel Palazzo della Civiltà Italiana all\u2019EUR.',
        text: 'Un intervento del 2016 per gli headquarter di Fendi a Roma.',
        src: AL + '182038/fendi-hq.html'
      },
      {
        id: 'siae', n: '04', name: 'Siae', sub: 'Roma', place: 'Roma', year: '',
        sector: 'Workplace', role: 'Arredo ufficio',
        img: 'img/pr-siae.jpg', gallery: ALI(["a603ab49-9317-4c91-aec0-97f0efae61c2", "e7c918b9-80f7-48e4-a387-54926eee0f57", "e41caae8-b0a9-474e-b6b0-ac2ef24689ab"]),
        lead: 'Spazi di lavoro per la Società Italiana degli Autori ed Editori.',
        text: '',
        src: AL + '340857/siae.html'
      },
      {
        id: 'esa', n: '05', name: 'ESA Engineering', sub: 'Sesto Fiorentino', place: 'Sesto Fiorentino', year: '2025',
        sector: 'Workplace', role: 'Contractor',
        img: 'img/pr-esa.jpg', gallery: ALI(["dc749c5a-bc76-4138-851f-ecf53af69cef", "8a3a6e54-0a05-4d2e-a8b7-d44b779f5b68", "03c129fa-66d4-4c38-a329-cc945e2be23f", "3ff8f617-035e-407d-9c10-0f0037759149", "f821b7be-65b0-473c-9855-52227decb44a", "e14d2891-3c86-46ab-85de-6c3a5a1d9383", "9e3127b3-c056-4982-8ca7-45f206133560", "9306205d-bc6e-4feb-935f-8efce90fadb5"]),
        lead: 'Una sede operativa in Toscana, realizzata da XOffice come contractor.',
        text: '',
        src: AL + '340918/esa-engineering.html'
      },
      {
        id: 'adr', n: '06', name: 'ADR', sub: 'Aeroporto di Fiumicino', place: 'Fiumicino', year: '2016',
        sector: 'Spazi pubblici', role: 'Arredo e contract',
        img: 'img/pr-adr.jpg', gallery: ALI(["e8790f0d-8675-4498-bc1a-481ae325d116", "93fab678-a9f7-4144-a992-07811f364931", "387d9dcf-85ac-42cd-982f-6a845fa7282b", "14150df0-3ae9-465e-b322-0e927f4b6837", "416f0baa-9d55-4661-99d3-077983c3b0a5", "5c0deb5d-7411-4531-b313-e610de9f56a0", "71bed19c-c2c4-4b5c-9330-d1e2cdf1687a", "e41b2028-2471-4f8d-94a3-ada88ed88890", "f89d027e-d007-452b-9634-9f6f70988da1"]),
        lead: 'Spazi per Aeroporti di Roma, nello scalo internazionale di Fiumicino.',
        text: 'Il lavoro per ADR comprende l’aeroporto di Fiumicino (2016) e quello di Ciampino (2017).',
        also: ['ADR · Aeroporto di Ciampino · 2017'],
        src: AL + '197536/adr-aeroporto-di-fiumicino.html'
      },
      {
        id: 'wac', n: '07', name: 'WAC', sub: 'Milano', place: 'Milano', year: '2025',
        sector: 'Workplace', role: 'Contractor',
        img: 'img/pr-wac.jpg', gallery: ALI(["3204fb83-c788-4451-a423-84886f99ae7f", "90e89e4c-987a-490f-bfed-35756cfc9fe7", "258d87b3-1495-42a6-b35b-78331ed8c1ce", "4fbeb66d-8fcc-4aaa-89cb-c7c83be7772e", "cb2ed6fc-2ea6-49e9-aa3f-73dd3dcd4d0e", "2f264d1b-cbde-4711-88d7-f86372afcb7a", "80538a2c-3d94-4883-8323-28a78dfa5e69", "58543aa5-525b-4936-996c-5c2b4fca7b00"]),
        lead: 'Un progetto milanese completato nel 2025.',
        text: '',
        src: AL + '340916/wak.html'
      }
    ],

    /* Archivio completo dalle schede pubbliche (anno indicato solo dove certo) */
    archive: [
      ['Clinica Pascali', 'Roma', '2025', '343604/clinica-pascali.html', 'Sanità'],
      ['ENEL', 'Genova', '2025', '340909/enel.html', 'Workplace'],
      ['INAIL', 'Roma', '', '340914/inail.html', 'Pubblica amministrazione'],
      ['Edison', 'Milano', '', '340845/edison.html', 'Workplace'],
      ['Enav', 'Roma', '', '340850/enav.html', 'Workplace'],
      ['Angelini Pharma', 'Roma', '', '340851/angelini-pharma.html', 'Workplace'],
      ['IBL Banca', 'Roma', '', '340853/ibl-banca.html', 'Workplace'],
      ['Palazzo Chigi', 'Roma', '2024', '340907/palazzo-chigi.html', 'Istituzioni'],
      ['Roma Servizi per la Mobilità', 'Roma', '2023', '340911/roma-servizi-per-la-mobilita.html', 'Pubblica amministrazione'],
      ['Cassa Depositi e Prestiti', 'Roma', '2023', '340892/cassa-depositi-e-prestiti.html', 'Workplace'],
      ['ENEL', 'Roma', '2023', '340902/enel.html', 'Workplace'],
      ['Dior', 'Milano', '2023', '340874/dior.html', 'Retail & luxury'],
      ['Dior', 'Padova', '2023', '340872/dior.html', 'Retail & luxury'],
      ['citizenM', 'Roma', '2023', '340860/citizenm.html', 'Hospitality'],
      ['Porsche', 'Brescia', '2021', '340859/porsche.html', 'Retail'],
      ['Jungle Office · XO Hub', 'Roma', '2017', '216674/jungle-office.html', 'Sede XOffice'],
      ['LUISS Business School', 'Roma', '2017', '201838/luiss-business-school.html', 'Formazione'],
      ['ADR Aeroporto di Ciampino', 'Roma', '2017', '201840/adr-aeroporto-di-ciampino.html', 'Spazi pubblici'],
      ['Linea restaurant & Typo coffee bookshop', 'Roma', '2017', '210806/linea-restaurant-typo-coffe-bookshop.html', 'Ristorazione'],
      ['ALD Automotive HQ', 'Roma', '2017', '211462/ald-automotive-hq.html', 'Workplace'],
      ['eFM HQ', 'Roma', '2016', '181229/efm-hq.html', 'Workplace'],
      ['Alitalia HQ', 'Fiumicino', '2016', '183437/alitalia-hq.html', 'Workplace'],
      ['CDP Cassa Depositi e Prestiti', 'Milano', '2016', '183460/cdp-cassa-depositi-e-prestiti.html', 'Workplace'],
      ['PwC PricewaterhouseCoopers', 'Milano', '2016', '183461/pwc-pricewaterhousecoopers.html', 'Workplace'],
      ['WFP World Food Programme', 'Roma', '2016', '197537/wfp-world-food-programm.html', 'Organizzazioni internazionali'],
      ['SAP', 'Roma', '2016', '197538/sap.html', 'Workplace'],
      ['ENEL HQ', 'Roma', '2016', '197539/enel-hq.html', 'Workplace'],
      ['GESAC HQ', 'Napoli', '2016', '197540/gesac-hq.html', 'Spazi pubblici']
    ].map(function (r) { return { name: r[0], place: r[1], year: r[2], url: AL + r[3], sector: r[4] }; }),

    products: [
      {
        id: 'nvl', name: 'NVL Tavolo', size: '250×130 cm', brand: 'MDF Italia', designer: 'Jean Nouvel Design',
        cat: 'tavoli', catLabel: 'Tavoli', price: 12428, isNew: true,
        imgs: [SHOP + '3b8_2.jpg', SHOP + '3b6_67ad9bc6c7bfa64f16720134_7.jpg', SHOP + '3b7_nvl-table-universal-armchair-lifestyle-23-mdfitalia-~-~media--aa5d92e7--query%402x.80feabcf.jpg'],
        desc: 'Un tavolo dal carattere architettonico, pensato per sale meeting, ambienti direzionali e spazi di rappresentanza. Geometrie pure, materiali di pregio e finiture selezionate costruiscono un equilibrio tra eleganza, funzionalità e presenza scenica.',
        specs: [['Dimensioni', 'L 250 cm · P 130 cm · H 74 cm'], ['Finiture', 'Pietra ricostruita bianco calce'], ['Designer', 'Jean Nouvel Design'], ['Marchio', 'MDF Italia']]
      },
      {
        id: 'random', name: 'Random 2C – 3C', size: 'Libreria', brand: 'MDF Italia', designer: 'Neuland Industriedesign',
        cat: 'librerie', catLabel: 'Librerie', price: 1177, isNew: true,
        imgs: [SHOP + '3bf_random-3c-mdf-fondo.jpg', SHOP + '3be_random-2-c.jpg', SHOP + '3bd_random-2-c-2-c-mdf-italia-2.jpg'],
        desc: 'Random 2C e 3C sono moduli libreria versatili e contemporanei, pensati per ampliare le possibilità compositive della collezione Random. La struttura leggera e modulare crea soluzioni funzionali per uffici, spazi contract e ambienti condivisi, unendo contenimento, ordine e qualità estetica.',
        specs: [['Dimensioni', 'Configurazioni 2C e 3C: le misure variano in base alla composizione'], ['Finiture', 'Pannelli in fibra di legno a media densità laccati opachi, bianco o grigio medio microgoffrato; schienale in melaminico. Box opzionali in tessuto tecnico, corpo tortora'], ['Designer', 'Neuland Industriedesign'], ['Marchio', 'MDF Italia']]
      },
      {
        id: 'duded', name: 'Duded', size: 'Seduta', brand: 'Cassina', designer: 'Patricia Urquiola',
        cat: 'sedute', catLabel: 'Sedute', price: 3640, isNew: true,
        imgs: [SHOP + '3c0_cq5dam.thumbnail.1500.1500.jpg', SHOP + '3c1_cq5dam.thumbnail.1500.1500-2.jpg', SHOP + '3c2_cq5dam.thumbnail.1500.1500-1.jpg'],
        desc: 'Una sedia di design dalle forme morbide e avvolgenti e dal comfort contemporaneo, progettata da Patricia Urquiola con grande attenzione all’ambiente.',
        specs: [['Dimensioni', '60 × 51 cm'], ['Finiture', 'Tessuto O · Vinaccia · Otterlo 13O052'], ['Designer', 'Patricia Urquiola'], ['Marchio', 'Cassina']]
      }
    ],

    partners: [['vitra', 'Vitra'], ['moroso', 'Moroso'], ['arper', 'Arper'], ['thonet', 'Thonet'], ['lapalma', 'Lapalma'], ['mdf', 'MDF Italia'], ['lago', 'Lago'], ['citterio', 'Citterio'], ['unifor', 'Unifor'], ['mangini', 'Mangini'], ['dieffebi', 'Dieffebi'], ['bencore', 'Bencore']]
  };
  window.XO.logoSrc = function (k) { return k === 'mdf' ? CDN + '37f_6_mdf.png' : 'img/lg-' + k + '.png'; };
})();
