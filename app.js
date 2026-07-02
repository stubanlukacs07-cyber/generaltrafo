/* =====================================================================
   STUBÁN GENERÁL TRAFO ZRT. — weboldal logika
   =====================================================================
   Az alábbi két tömb (PRODUCTS és CONTACTS) szabadon szerkeszthető.
   Új terméket / elérhetőséget elég ide felvenni, a weboldal automatikusan
   frissül. A szövegek fordításai lentebb az I18N objektumban vannak.
===================================================================== */

/* ---------------------------------------------------------------------
   1) ÉRTÉKESÍTÉS – termékadatok  (szabadon szerkeszthető)
   ---------------------------------------------------------------------
   Középfeszültségű transzformátorok (category:'kof') a szűrhető táblázathoz,
   olajszigetelésű nagyfeszültségű ellenállások (category:'ell') a kártyákhoz.
   condition: 'uj' (Új) | 'hasznalt' (Használt)
   design   : 'olaj' (Olajos) | 'szaraz' (Száraz)
   stock    : 'keszleten' (Készleten) | 'rendelesre' (Rendelésre)
   datasheet: adatlap linkje (üresen → "—" jelenik meg az Adatlap oszlopban)
--------------------------------------------------------------------- */
const PRODUCTS = [
  // ---- Középfeszültségű transzformátorok (táblázat) ----
  { category:'kof', kva:250,  voltage:'10/0,4 kV',  tap:'± 3 %',       group:'Dyn 5', design:'olaj',   weight:1280, maker:'Ganz',   condition:'uj',       stock:'keszleten',  datasheet:'' },
  { category:'kof', kva:400,  voltage:'22/0,42 kV', tap:'± 2 x 2,5 %', group:'Dyn 5', design:'olaj',   weight:1370, maker:'Ganz',   condition:'uj',       stock:'keszleten',  datasheet:'' },
  { category:'kof', kva:630,  voltage:'22/0,42 kV', tap:'± 2 x 2,5 %', group:'Dyn 5', design:'olaj',   weight:2440, maker:'BEZ',    condition:'uj',       stock:'keszleten',  datasheet:'' },
  { category:'kof', kva:630,  voltage:'22/0,42 kV', tap:'± 2 x 2,5 %', group:'Dyn 5', design:'olaj',   weight:2450, maker:'BEZ',    condition:'hasznalt', stock:'rendelesre', datasheet:'' },
  { category:'kof', kva:800,  voltage:'22/0,42 kV', tap:'± 2 x 2,5 %', group:'Dyn 5', design:'olaj',   weight:3015, maker:'BEZ',    condition:'hasznalt', stock:'rendelesre', datasheet:'' },
  { category:'kof', kva:1000, voltage:'22/0,42 kV', tap:'± 2 x 2,5 %', group:'Dyn 5', design:'olaj',   weight:3330, maker:'Csepel', condition:'uj',       stock:'keszleten',  datasheet:'' },
  { category:'kof', kva:1000, voltage:'22/0,42 kV', tap:'± 2 x 2,5 %', group:'Dyn 5', design:'szaraz', weight:2875, maker:'BEZ',    condition:'hasznalt', stock:'rendelesre', datasheet:'' },
  { category:'kof', kva:1600, voltage:'36/10,5 kV', tap:'± 3 %',       group:'Yyn 6', design:'olaj',   weight:4825, maker:'Csepel', condition:'uj',       stock:'keszleten',  datasheet:'' },
  { category:'kof', kva:1600, voltage:'22/0,42 kV', tap:'± 2 x 2,5 %', group:'Dyn 5', design:'szaraz', weight:4200, maker:'SGB',    condition:'uj',       stock:'rendelesre', datasheet:'' },
  { category:'kof', kva:2500, voltage:'22/0,42 kV', tap:'± 2 x 2,5 %', group:'Dyn 5', design:'olaj',   weight:5675, maker:'SGB',    condition:'uj',       stock:'rendelesre', datasheet:'' },

  // ---- Olajszigetelésű nagyfeszültségű ellenállások (kártyák) ----
  { category:'ell', type:'HFE',   ratedV:'24 kV', resistance:'0,5 Ω',  power:'100 kW', condition:'uj',       stock:'rendelesre' },
  { category:'ell', type:'FANOE', ratedV:'36 kV', resistance:'1,0 Ω',  power:'160 kW', condition:'uj',       stock:'rendelesre' },
  { category:'ell', type:'HFE',   ratedV:'12 kV', resistance:'0,25 Ω', power:'63 kW',  condition:'hasznalt', stock:'keszleten' },
];

/* ---------------------------------------------------------------------
   2) KAPCSOLAT – elérhetőségek (nevek/telefonok szabadon módosíthatók)
   ---------------------------------------------------------------------
   A name/phone/email mezők egyelőre helykitöltők – írd át valós adatokra.
   A roleKey a fordításban lévő beosztás-nevet választja ki.
--------------------------------------------------------------------- */
const CONTACTS = [
  { roleKey:'r_plant',   name:'—', phone:'+36 96 000 000', email:'uzemvezeto@generaltrafo.hu' },
  { roleKey:'r_tech',    name:'—', phone:'+36 96 000 001', email:'muszak@generaltrafo.hu' },
  { roleKey:'r_sales',   name:'—', phone:'+36 96 000 002', email:'ertekesites@generaltrafo.hu' },
  { roleKey:'r_test',    name:'—', phone:'+36 96 000 003', email:'probaterem@generaltrafo.hu' },
  { roleKey:'r_finance', name:'—', phone:'+36 96 000 004', email:'szamvitel@generaltrafo.hu' },
];

const COMPANY = {
  address: '9027 Győr, Kandó Kálmán utca 11-13.',
  email:   'info@generaltrafo.hu',
  phoneDisplay: '+36 96 527 640',
  phoneHref: '+3696527640',
};

/* =====================================================================
   3) TÖBBNYELVŰ TARTALOM  (HU / EN / DE / SK / CS)
===================================================================== */
const I18N = {};

/* -------------------------------- MAGYAR -------------------------------- */
I18N.hu = {
  langName:'Magyar', code:'HU',
  nav:{home:'Főoldal', about:'Cégismertető', services:'Szolgáltatások', sales:'Értékesítés', career:'Karrier', contact:'Kapcsolat'},
  call:'Hívás', quote:'Árajánlatkérés', more:'Részletek', apply:'Jelentkezés', send:'Küldés',
  hero:{
    eyebrow:'STUBÁN GENERÁL TRAFO ZRT.',
    title:'Transzformátor-diagnosztika, javítás és gyártás',
    lead:'Több mint 30 év tapasztalat a közép- és nagyfeszültségű transzformátorok szervizelésében, javításában és gyártásában — 120 kV / 50.000 kVA-ig.',
    badge:'Nagyfeszültségű transzformátor',
    stats:[{n:'30+', l:'év tapasztalat'},{n:'120 kV', l:'feszültségig'},{n:'50.000', l:'kVA-ig'}]
  },
  services:{
    eyebrow:'Szolgáltatásaink', title:'Szolgáltatások',
    sub:'Közép- és nagyfeszültségű transzformátorok teljes körű karbantartása és szervizelése.',
    items:[
      {icon:'shield', h:'Szakértelem', p:'Tapasztalt mérnökcsapatunk a legmodernebb diagnosztikai eszközökkel dolgozik a transzformátorok állapotfelmérésében.', tag:'120 kV · 50.000 kVA'},
      {icon:'search', h:'Diagnosztika és vizsgálatok', p:'Teljes körű villamos, kémiai és hőtani vizsgálatok a transzformátorok élettartamának meghosszabbításáért.', tag:'HGA · HŐTANI', detail:'Teljes körű villamos vizsgálatok: szigetelési ellenállás mérése, transzformátorolaj-vizsgálat (HGA – hibagáz-analízis), tekercsellenállás-mérés, rövidzárási impedancia mérése, üresjárási és terhelési próba, hőtani vizsgálatok.'},
      {icon:'wrench', h:'Transzformátor javítás és felújítás', p:'NAF/KÖF és KÖF/KIF transzformátorok teljeskörű karbantartása és felújítása. 120 kV / 50.000 kVA-ig.', tag:'Javítás · Felújítás'},
      {icon:'drop', h:'Olajregenerálás', p:'Transzformátorolajok helyszíni és műhelyi regenerálása, víztelenítése és gáztalanítása.', tag:'Regenerálás', detail:'Transzformátorolajok helyszíni és műhelyi regenerálása, víztelenítése és gáztalanítása. Az olaj élettartamának jelentős meghosszabbítása korszerű regeneráló berendezésekkel.'},
      {icon:'gauge', h:'Helyszíni szerelés', p:'Transzformátorok helyszíni telepítése, üzembe helyezése és próbaüzeme.', tag:'Telepítés'},
      {icon:'calendar', h:'Karbantartási szerződések', p:'Időszakos és állapotalapú karbantartás hosszú távú szerződés keretében.', tag:'Karbantartás'}
    ]
  },
  partners:{eyebrow:'Partnereink'},
  certs:{eyebrow:'Tanúsítványok', title:'Tanúsítványaink',
    items:[
      {name:'MSZ EN ISO 9001:2015', sub:'Minőségirányítási rendszer', img:'./assets/certificates/iso-9001.jpg'},
      {name:'MSZ EN ISO 14001:2015', sub:'Környezetközpontú irányítás', img:'./assets/certificates/iso-14001.jpg'},
      {name:'MSZ ISO 45001:2018', sub:'Munkahelyi egészségvédelem és biztonság', img:'./assets/certificates/iso-45001.jpg'}
    ]},
  homeCta:{title:'Kérjen árajánlatot még ma', sub:'A leggyorsabb válasz a telefon — hívjon minket bátran, vagy küldjön üzenetet.', btn:'Kapcsolatfelvétel'},
  about:{
    eyebrow:'Cégismertető', title:'A Stubán Generál Trafo Zrt.',
    sub:'Transzformátor-diagnosztika, javítás és gyártás több mint 30 éves tapasztalattal.',
    leadP:'A Stubán Generál Trafo Zrt. egyike Magyarország vezető transzformátor-szerviz vállalatainak, több mint három évtizedes tapasztalattal a nagyfeszültségű transzformátorok területén.',
    p1:'Győri telephelyünkön korszerű műhelyekkel és diagnosztikai laborral rendelkezünk, amely 120 kV-ig és 50.000 kVA-ig képes transzformátorok teljes körű javítására, felújítására és átalakítására.',
    p2:'Munkatársaink több évtizedes szakmai tapasztalattal rendelkeznek, és folyamatosan képzik magukat a legújabb technológiák alkalmazásában.',
    tlTitle:'Mérföldköveink',
    timeline:[
      {h:'Cégalapítás — a transzformátor-szerviz tevékenység megkezdése', p:'A cég megalakulásával kezdetét vette a transzformátorok professzionális javítása és karbantartása. Kezdetben kisebb teljesítményű egységekre fókuszáltunk, majd fokozatosan bővítettük kapacitásunkat.'},
      {h:'ISO 9001 minőségirányítási rendszer bevezetése', p:'A minőségirányítási rendszer bevezetésével folyamataink átláthatóbbá és kiszámíthatóbbá váltak, megalapozva a hosszú távú partnerségeket.'},
      {h:'Diagnosztikai labor kialakítása, szolgáltatásbővítés', p:'Korszerű diagnosztikai laborunk kialakításával bővítettük szolgáltatásainkat: olajvizsgálat, hibagáz-analízis (HGA) és villamos mérések egy helyen.'},
      {h:'Nemzetközi piacra lépés, EU-s projektek indítása', p:'Sikeresen nyitottunk a nemzetközi piacok felé, és részt vettünk több jelentős európai uniós energetikai projektben, tovább erősítve piaci pozícióinkat.'}
    ],
    viewerTitle:'Interaktív 3D modell', viewerBadge:'3D nézet', viewerHint:'Húzd a forgatáshoz · görgess a nagyításhoz'
  },
  sales:{
    eyebrow:'Termékkatalógus',
    titleKof:'Középfeszültségű transzformátorok',
    titleEll:'Olajszigetelésű nagyfeszültségű ellenállások (HFE, FANOE)',
    fAll:'Összes', fCondition:'Állapot', fDesign:'Kivitel', fStock:'Készlet', fMaker:'Gyártó',
    condition:{uj:'Új', hasznalt:'Használt'}, design:{olaj:'Olajos', szaraz:'Száraz'}, stock:{keszleten:'Készleten', rendelesre:'Rendelésre'},
    colDs:'Adatlap', colKva:'Teljesítmény', colVolt:'Feszültségszint', colTap:'Kapcs. mérték', colGroup:'Kapcs. csoport', colDesign:'Kivitel', colWeight:'Tömeg', colMaker:'Gyártó', colStock:'Készlet', colQuote:'Ajánlat',
    quote:'Ajánlatkérés', empty:'A megadott szűrőkkel nincs találat.',
    ellNamedV:'Névl. feszültség', ellRes:'Ellenállás', ellPower:'Teljesítmény'
  },
  career:{
    eyebrow:'Karrier', title:'Csatlakozzon csapatunkhoz',
    sub:'Motivált szakembereket keresünk, akikkel együtt fejleszthetjük tovább a magyar transzformátor-szervizt.',
    jobs:[
      {icon:'draft', h:'Transzformátor-tervező mérnök', p:'Transzformátorok tervezése és diagnosztikája. Nagyfeszültségű berendezésekkel szerzett tapasztalat előny.'},
      {icon:'wrench', h:'Transzformátor-szerelő', p:'Transzformátorok szerelése, javítása és karbantartása műhelyben és helyszínen.'},
      {icon:'check', h:'Minőségbiztosítási szakértő', p:'ISO szabványok szerinti minőségirányítás, vizsgálatok koordinálása és dokumentálása.'}
    ]
  },
  contact:{
    eyebrow:'Kapcsolat', title:'Vegye fel velünk a kapcsolatot',
    sub:'A leggyorsabb válasz a telefon — hívjon minket bátran, vagy írjon üzenetet az alábbi űrlapon.',
    reach:'Elérhetőségeink', team:'Kollégáink',
    roles:{r_plant:'Üzemvezető', r_tech:'Műszaki vezető', r_sales:'Értékesítés', r_test:'Próbaterem', r_finance:'Számvitel'},
    addr:'Cím', mail:'E-mail', phone:'Telefon',
    formTitle:'Írjon nekünk', formSub:'Töltse ki az űrlapot, és munkatársunk hamarosan felveszi Önnel a kapcsolatot.',
    fName:'Név', fEmail:'E-mail', fPhone:'Telefon', fSubject:'Tárgy', fMsg:'Üzenet / Specifikáció',
    subjectPlaceholder:'Miben segíthetünk?', note:'A „Küldés” gomb megnyitja az e-mail programját az előre kitöltött üzenettel.'
  },
  footer:{tagline:'Transzformátorok diagnosztikája, javítása és gyártása több mint 30 éves szakértelemmel.', colServices:'Szolgáltatások', colCompany:'Cégismertető', contact:'Kapcsolat', rights:'Minden jog fenntartva.'}
};

/* -------------------------------- ENGLISH -------------------------------- */
I18N.en = {
  langName:'English', code:'EN',
  nav:{home:'Home', about:'About', services:'Services', sales:'Sales', career:'Career', contact:'Contact'},
  call:'Call', quote:'Request a quote', more:'Details', apply:'Apply', send:'Send',
  hero:{eyebrow:'STUBÁN GENERÁL TRAFO ZRT.', title:'Transformer diagnostics, repair and manufacturing',
    lead:'Over 30 years of experience in servicing, repairing and manufacturing medium- and high-voltage transformers — up to 120 kV / 50,000 kVA.',
    badge:'High-voltage transformer',
    stats:[{n:'30+', l:'years of experience'},{n:'120 kV', l:'up to'},{n:'50,000', l:'up to kVA'}]},
  services:{eyebrow:'Our services', title:'Services', sub:'Complete maintenance and servicing of medium- and high-voltage transformers.',
    items:[
      {icon:'shield', h:'Expertise', p:'Our experienced engineering team works with state-of-the-art diagnostic tools to assess transformer condition.', tag:'120 kV · 50,000 kVA'},
      {icon:'search', h:'Diagnostics & Testing', p:'Complete electrical, chemical and thermal testing to extend transformer lifespan.', tag:'DGA · THERMAL', detail:'Full electrical testing: insulation resistance, transformer oil analysis (DGA – dissolved gas analysis), winding resistance, short-circuit impedance, no-load and load testing, thermal testing.'},
      {icon:'wrench', h:'Transformer repair & refurbishment', p:'Complete maintenance and refurbishment of HV/MV and MV/LV transformers, up to 120 kV / 50,000 kVA.', tag:'Repair · Refurbishment'},
      {icon:'drop', h:'Oil regeneration', p:'On-site and workshop regeneration, dehydration and degassing of transformer oils.', tag:'Regeneration', detail:'On-site and workshop regeneration, dehydration and degassing of transformer oils. Significantly extends oil lifespan with modern regeneration equipment.'},
      {icon:'gauge', h:'On-site installation', p:'On-site installation, commissioning and test operation of transformers.', tag:'Installation'},
      {icon:'calendar', h:'Maintenance contracts', p:'Periodic and condition-based maintenance under long-term contracts.', tag:'Maintenance'}
    ]},
  partners:{eyebrow:'Our partners'},
  certs:{eyebrow:'Certificates', title:'Our certificates',
    items:[
      {name:'MSZ EN ISO 9001:2015', sub:'Quality management system', img:'./assets/certificates/iso-9001.jpg'},
      {name:'MSZ EN ISO 14001:2015', sub:'Environmental management', img:'./assets/certificates/iso-14001.jpg'},
      {name:'MSZ ISO 45001:2018', sub:'Occupational health & safety', img:'./assets/certificates/iso-45001.jpg'}
    ]},
  homeCta:{title:'Request a quote today', sub:'The fastest answer is a phone call — feel free to call us, or send a message.', btn:'Get in touch'},
  about:{eyebrow:'About', title:'Stubán Generál Trafo Zrt.', sub:'Transformer diagnostics, repair and manufacturing with over 30 years of experience.',
    leadP:'Stubán Generál Trafo Zrt. is one of Hungary\u2019s leading transformer service companies, with more than three decades of experience in high-voltage transformers.',
    p1:'At our Győr site, we have modern workshops and a diagnostic laboratory capable of complete repair, refurbishment and conversion of transformers up to 120 kV and 50,000 kVA.',
    p2:'Our staff have decades of professional expertise and continuously train in the application of the latest technologies.',
    tlTitle:'Our milestones',
    timeline:[
      {h:'Company founded — start of transformer service activity', p:'With the founding of the company, professional repair and maintenance of transformers began. Initially focused on smaller units, we gradually expanded our capacity.'},
      {h:'Introduction of the ISO 9001 quality management system', p:'The quality management system made our processes more transparent and predictable, laying the foundation for long-term partnerships.'},
      {h:'Diagnostic lab established, services expanded', p:'By establishing a modern diagnostic laboratory, we expanded our services: oil analysis, dissolved gas analysis (DGA) and electrical measurements in one place.'},
      {h:'Entry into international markets, launch of EU projects', p:'We successfully opened up to international markets and took part in several major European Union energy projects.'}
    ],
    viewerTitle:'Interactive 3D model', viewerBadge:'3D view', viewerHint:'Drag to rotate · scroll to zoom'},
  sales:{
    eyebrow:'Product catalogue',
    titleKof:'Medium-voltage transformers',
    titleEll:'Oil-insulated high-voltage resistors (HFE, FANOE)',
    fAll:'All', fCondition:'Condition', fDesign:'Design', fStock:'Stock', fMaker:'Manufacturer',
    condition:{uj:'New', hasznalt:'Used'}, design:{olaj:'Oil-type', szaraz:'Dry-type'}, stock:{keszleten:'In stock', rendelesre:'To order'},
    colDs:'Data sheet', colKva:'Power', colVolt:'Voltage level', colTap:'Tap range', colGroup:'Vector group', colDesign:'Design', colWeight:'Weight', colMaker:'Manufacturer', colStock:'Stock', colQuote:'Quote',
    quote:'Request a quote', empty:'No results for the selected filters.',
    ellNamedV:'Rated voltage', ellRes:'Resistance', ellPower:'Power'
  },
  career:{eyebrow:'Career', title:'Join our team',
    sub:'We are looking for motivated professionals to help us keep developing transformer service in Hungary.',
    jobs:[
      {icon:'draft', h:'Transformer design engineer', p:'Transformer design and diagnostics. Experience with high-voltage equipment is an advantage.'},
      {icon:'wrench', h:'Transformer fitter', p:'Assembly, repair and maintenance of transformers in the workshop and on site.'},
      {icon:'check', h:'Quality assurance specialist', p:'Quality management to ISO standards, coordination and documentation of tests.'}
    ]},
  contact:{eyebrow:'Contact', title:'Get in touch with us',
    sub:'The fastest answer is a phone call — feel free to call us, or write a message using the form below.',
    reach:'Our contact details', team:'Our colleagues',
    roles:{r_plant:'Plant manager', r_tech:'Technical director', r_sales:'Sales', r_test:'Test room', r_finance:'Accounting'},
    addr:'Address', mail:'E-mail', phone:'Phone',
    formTitle:'Write to us', formSub:'Fill in the form and our colleague will get back to you shortly.',
    fName:'Name', fEmail:'E-mail', fPhone:'Phone', fSubject:'Subject', fMsg:'Message / Specification',
    subjectPlaceholder:'How can we help?', note:'The “Send” button opens your e-mail app with the message pre-filled.'
  },
  footer:{tagline:'Transformer diagnostics, repair and manufacturing with over 30 years of expertise.', colServices:'Services', colCompany:'About', contact:'Contact', rights:'All rights reserved.'}
};

/* -------------------------------- DEUTSCH -------------------------------- */
I18N.de = {
  langName:'Deutsch', code:'DE',
  nav:{home:'Startseite', about:'Über uns', services:'Leistungen', sales:'Verkauf', career:'Karriere', contact:'Kontakt'},
  call:'Anrufen', quote:'Angebot anfordern', more:'Details', apply:'Bewerben', send:'Senden',
  hero:{eyebrow:'STUBÁN GENERÁL TRAFO ZRT.', title:'Transformator-Diagnostik, -Reparatur und -Fertigung',
    lead:'Über 30 Jahre Erfahrung in Wartung, Reparatur und Fertigung von Mittel- und Hochspannungstransformatoren — bis 120 kV / 50.000 kVA.',
    badge:'Hochspannungstransformator',
    stats:[{n:'30+', l:'Jahre Erfahrung'},{n:'120 kV', l:'bis zu'},{n:'50.000', l:'bis kVA'}]},
  services:{eyebrow:'Unsere Leistungen', title:'Leistungen', sub:'Vollständige Wartung und Instandhaltung von Mittel- und Hochspannungstransformatoren.',
    items:[
      {icon:'shield', h:'Fachkompetenz', p:'Unser erfahrenes Ingenieurteam arbeitet mit modernsten Diagnosewerkzeugen bei der Zustandsbewertung von Transformatoren.', tag:'120 kV · 50.000 kVA'},
      {icon:'search', h:'Diagnostik & Prüfungen', p:'Umfassende elektrische, chemische und thermische Prüfungen zur Verlängerung der Transformator-Lebensdauer.', tag:'DGA · THERMISCH', detail:'Vollständige elektrische Prüfungen: Isolationswiderstandsmessung, Transformatoröl-Analyse (DGA), Wicklungswiderstandsmessung, Kurzschlussimpedanzmessung, Leerlauf- und Belastungsprüfung, thermische Prüfungen.'},
      {icon:'wrench', h:'Transformator-Reparatur und -Überholung', p:'Vollständige Wartung und Überholung von HS/MS- und MS/NS-Transformatoren, bis 120 kV / 50.000 kVA.', tag:'Reparatur · Überholung'},
      {icon:'drop', h:'Ölregeneration', p:'Vor-Ort- und Werkstattregeneration, Entwässerung und Entgasung von Transformatorölen.', tag:'Regeneration', detail:'Vor-Ort- und Werkstattregeneration, Entwässerung und Entgasung von Transformatorölen. Deutliche Verlängerung der Öllebensdauer mit modernen Regenerationsanlagen.'},
      {icon:'gauge', h:'Vor-Ort-Montage', p:'Vor-Ort-Installation, Inbetriebnahme und Probebetrieb von Transformatoren.', tag:'Installation'},
      {icon:'calendar', h:'Wartungsverträge', p:'Periodische und zustandsbasierte Wartung im Rahmen langfristiger Verträge.', tag:'Wartung'}
    ]},
  partners:{eyebrow:'Unsere Partner'},
  certs:{eyebrow:'Zertifikate', title:'Unsere Zertifikate',
    items:[
      {name:'MSZ EN ISO 9001:2015', sub:'Qualitätsmanagementsystem', img:'./assets/certificates/iso-9001.jpg'},
      {name:'MSZ EN ISO 14001:2015', sub:'Umweltmanagement', img:'./assets/certificates/iso-14001.jpg'},
      {name:'MSZ ISO 45001:2018', sub:'Arbeits- und Gesundheitsschutz', img:'./assets/certificates/iso-45001.jpg'}
    ]},
  homeCta:{title:'Fordern Sie noch heute ein Angebot an', sub:'Die schnellste Antwort ist ein Anruf — rufen Sie uns an oder senden Sie eine Nachricht.', btn:'Kontakt aufnehmen'},
  about:{eyebrow:'Über uns', title:'Stubán Generál Trafo Zrt.', sub:'Transformator-Diagnostik, -Reparatur und -Fertigung mit über 30 Jahren Erfahrung.',
    leadP:'Die Stubán Generál Trafo Zrt. ist eines der führenden Transformator-Serviceunternehmen Ungarns mit über drei Jahrzehnten Erfahrung im Bereich Hochspannungstransformatoren.',
    p1:'An unserem Standort in Győr verfügen wir über moderne Werkstätten und ein Diagnoselabor, das die vollständige Reparatur, Überholung und den Umbau von Transformatoren bis 120 kV und 50.000 kVA ermöglicht.',
    p2:'Unsere Mitarbeiter verfügen über jahrzehntelange Fachkompetenz und bilden sich ständig in der Anwendung neuester Technologien weiter.',
    tlTitle:'Unsere Meilensteine',
    timeline:[
      {h:'Firmengründung — Beginn der Transformator-Servicetätigkeit', p:'Mit der Gründung des Unternehmens begann die professionelle Reparatur und Wartung von Transformatoren. Zunächst auf kleinere Einheiten fokussiert, bauten wir unsere Kapazität schrittweise aus.'},
      {h:'Einführung des ISO 9001 Qualitätsmanagementsystems', p:'Mit dem Qualitätsmanagementsystem wurden unsere Prozesse transparenter und planbarer und legten den Grundstein für langfristige Partnerschaften.'},
      {h:'Einrichtung des Diagnoselabors, Erweiterung der Dienstleistungen', p:'Mit der Einrichtung eines modernen Diagnoselabors erweiterten wir unsere Leistungen: Ölanalyse, Gas-in-Öl-Analyse (DGA) und elektrische Messungen an einem Ort.'},
      {h:'Eintritt in internationale Märkte, Start von EU-Projekten', p:'Wir öffneten uns erfolgreich internationalen Märkten und nahmen an mehreren bedeutenden Energieprojekten der Europäischen Union teil.'}
    ],
    viewerTitle:'Interaktives 3D-Modell', viewerBadge:'3D-Ansicht', viewerHint:'Zum Drehen ziehen · zum Zoomen scrollen'},
  sales:{
    eyebrow:'Produktkatalog',
    titleKof:'Mittelspannungstransformatoren',
    titleEll:'Ölisolierte Hochspannungswiderstände (HFE, FANOE)',
    fAll:'Alle', fCondition:'Zustand', fDesign:'Ausführung', fStock:'Bestand', fMaker:'Hersteller',
    condition:{uj:'Neu', hasznalt:'Gebraucht'}, design:{olaj:'Öltyp', szaraz:'Trocken'}, stock:{keszleten:'Auf Lager', rendelesre:'Auf Bestellung'},
    colDs:'Datenblatt', colKva:'Leistung', colVolt:'Spannungsebene', colTap:'Anzapfung', colGroup:'Schaltgruppe', colDesign:'Ausführung', colWeight:'Gewicht', colMaker:'Hersteller', colStock:'Bestand', colQuote:'Angebot',
    quote:'Angebot anfordern', empty:'Keine Ergebnisse für die gewählten Filter.',
    ellNamedV:'Nennspannung', ellRes:'Widerstand', ellPower:'Leistung'
  },
  career:{eyebrow:'Karriere', title:'Werden Sie Teil unseres Teams',
    sub:'Wir suchen motivierte Fachkräfte, mit denen wir den Transformatorservice in Ungarn weiterentwickeln.',
    jobs:[
      {icon:'draft', h:'Transformator-Konstrukteur', p:'Konstruktion und Diagnostik von Transformatoren. Erfahrung mit Hochspannungsanlagen von Vorteil.'},
      {icon:'wrench', h:'Transformator-Monteur', p:'Montage, Reparatur und Wartung von Transformatoren in der Werkstatt und vor Ort.'},
      {icon:'check', h:'Qualitätssicherungs-Experte', p:'Qualitätsmanagement nach ISO-Normen, Koordination und Dokumentation von Prüfungen.'}
    ]},
  contact:{eyebrow:'Kontakt', title:'Nehmen Sie Kontakt mit uns auf',
    sub:'Die schnellste Antwort ist ein Anruf — rufen Sie uns an oder schreiben Sie eine Nachricht über das Formular.',
    reach:'Unsere Kontaktdaten', team:'Unsere Kollegen',
    roles:{r_plant:'Betriebsleiter', r_tech:'Technischer Leiter', r_sales:'Verkauf', r_test:'Prüffeld', r_finance:'Buchhaltung'},
    addr:'Adresse', mail:'E-Mail', phone:'Telefon',
    formTitle:'Schreiben Sie uns', formSub:'Füllen Sie das Formular aus, und unser Kollege meldet sich in Kürze bei Ihnen.',
    fName:'Name', fEmail:'E-Mail', fPhone:'Telefon', fSubject:'Betreff', fMsg:'Nachricht / Spezifikation',
    subjectPlaceholder:'Wie können wir helfen?', note:'Die Schaltfläche „Senden“ öffnet Ihr E-Mail-Programm mit der vorausgefüllten Nachricht.'
  },
  footer:{tagline:'Transformator-Diagnostik, -Reparatur und -Fertigung mit über 30 Jahren Erfahrung.', colServices:'Leistungen', colCompany:'Über uns', contact:'Kontakt', rights:'Alle Rechte vorbehalten.'}
};

/* -------------------------------- SLOVENČINA -------------------------------- */
I18N.sk = {
  langName:'Slovenčina', code:'SK',
  nav:{home:'Domov', about:'O nás', services:'Služby', sales:'Predaj', career:'Kariéra', contact:'Kontakt'},
  call:'Zavolať', quote:'Žiadosť o ponuku', more:'Detaily', apply:'Prihlásiť sa', send:'Odoslať',
  hero:{eyebrow:'STUBÁN GENERÁL TRAFO ZRT.', title:'Diagnostika, opravy a výroba transformátorov',
    lead:'Viac ako 30 rokov skúseností so servisom, opravami a výrobou transformátorov nízkeho a vysokého napätia — do 120 kV / 50 000 kVA.',
    badge:'Vysokonapäťový transformátor',
    stats:[{n:'30+', l:'rokov skúseností'},{n:'120 kV', l:'do'},{n:'50 000', l:'do kVA'}]},
  services:{eyebrow:'Naše služby', title:'Služby', sub:'Kompletná údržba a servis transformátorov stredného a vysokého napätia.',
    items:[
      {icon:'shield', h:'Odbornosť', p:'Náš skúsený tím inžinierov pracuje s najmodernejšími diagnostickými nástrojmi pri hodnotení stavu transformátorov.', tag:'120 kV · 50 000 kVA'},
      {icon:'search', h:'Diagnostika a skúšky', p:'Komplexné elektrické, chemické a tepelné skúšky na predĺženie životnosti transformátorov.', tag:'DGA · TEPELNÉ', detail:'Kompletné elektrické skúšky: meranie izolačného odporu, analýza transformátorového oleja (DGA), meranie odporu vinutia, meranie skratovej impedancie, skúšky naprázdno a pri zaťažení, tepelné skúšky.'},
      {icon:'wrench', h:'Opravy a renovácie transformátorov', p:'Kompletná údržba a renovácia transformátorov VN/SN a SN/NN, do 120 kV / 50 000 kVA.', tag:'Oprava · Renovácia'},
      {icon:'drop', h:'Regenerácia oleja', p:'Regenerácia, odvodnenie a odplynenie transformátorových olejov na mieste aj v dielni.', tag:'Regenerácia', detail:'Regenerácia, odvodnenie a odplynenie transformátorových olejov na mieste aj v dielni. Výrazné predĺženie životnosti oleja moderným regeneračným zariadením.'},
      {icon:'gauge', h:'Montáž na mieste', p:'Inštalácia, uvedenie do prevádzky a skúšobná prevádzka transformátorov na mieste.', tag:'Inštalácia'},
      {icon:'calendar', h:'Zmluvy o údržbe', p:'Periodická a stavovo orientovaná údržba v rámci dlhodobých zmlúv.', tag:'Údržba'}
    ]},
  partners:{eyebrow:'Naši partneri'},
  certs:{eyebrow:'Certifikáty', title:'Naše certifikáty',
    items:[
      {name:'MSZ EN ISO 9001:2015', sub:'Systém manažérstva kvality', img:'./assets/certificates/iso-9001.jpg'},
      {name:'MSZ EN ISO 14001:2015', sub:'Environmentálne manažérstvo', img:'./assets/certificates/iso-14001.jpg'},
      {name:'MSZ ISO 45001:2018', sub:'Bezpečnosť a ochrana zdravia pri práci', img:'./assets/certificates/iso-45001.jpg'}
    ]},
  homeCta:{title:'Vyžiadajte si ponuku ešte dnes', sub:'Najrýchlejšou odpoveďou je telefonát — zavolajte nám alebo pošlite správu.', btn:'Kontaktujte nás'},
  about:{eyebrow:'O nás', title:'Stubán Generál Trafo Zrt.', sub:'Diagnostika, opravy a výroba transformátorov s viac ako 30-ročnými skúsenosťami.',
    leadP:'Stubán Generál Trafo Zrt. je jednou z popredných maďarských spoločností pre servis transformátorov s viac ako tromi desaťročiami skúseností s vysokonapäťovými transformátormi.',
    p1:'Na našom pracovisku v Győri máme moderné dielne a diagnostické laboratórium schopné kompletnej opravy, renovácie a prestavby transformátorov do 120 kV a 50 000 kVA.',
    p2:'Naši zamestnanci majú desaťročia odborných skúseností a priebežne sa školia v aplikácii najnovších technológií.',
    tlTitle:'Naše míľniky',
    timeline:[
      {h:'Založenie spoločnosti — začiatok servisnej činnosti transformátorov', p:'Založením spoločnosti sa začala profesionálna oprava a údržba transformátorov. Spočiatku sme sa zameriavali na menšie jednotky a postupne sme rozširovali kapacitu.'},
      {h:'Zavedenie systému riadenia kvality ISO 9001', p:'Zavedením systému riadenia kvality sa naše procesy stali transparentnejšími a predvídateľnejšími, čo položilo základ dlhodobých partnerstiev.'},
      {h:'Zriadenie diagnostického laboratória, rozšírenie služieb', p:'Zriadením moderného diagnostického laboratória sme rozšírili naše služby: analýza oleja, analýza plynov v oleji (DGA) a elektrické merania na jednom mieste.'},
      {h:'Vstup na medzinárodné trhy, začiatok EU projektov', p:'Úspešne sme sa otvorili medzinárodným trhom a zúčastnili sme sa na viacerých významných energetických projektoch Európskej únie.'}
    ],
    viewerTitle:'Interaktívny 3D model', viewerBadge:'3D zobrazenie', viewerHint:'Ťahaním otáčajte · kolieskom priblížte'},
  sales:{
    eyebrow:'Katalóg produktov',
    titleKof:'Transformátory stredného napätia',
    titleEll:'Olejom izolované vysokonapäťové odpory (HFE, FANOE)',
    fAll:'Všetky', fCondition:'Stav', fDesign:'Vyhotovenie', fStock:'Sklad', fMaker:'Výrobca',
    condition:{uj:'Nové', hasznalt:'Použité'}, design:{olaj:'Olejové', szaraz:'Suché'}, stock:{keszleten:'Na sklade', rendelesre:'Na objednávku'},
    colDs:'Katalógový list', colKva:'Výkon', colVolt:'Napäťová úroveň', colTap:'Odbočky', colGroup:'Spojová skupina', colDesign:'Vyhotovenie', colWeight:'Hmotnosť', colMaker:'Výrobca', colStock:'Sklad', colQuote:'Ponuka',
    quote:'Žiadosť o ponuku', empty:'Pre zvolené filtre nie sú žiadne výsledky.',
    ellNamedV:'Menovité napätie', ellRes:'Odpor', ellPower:'Výkon'
  },
  career:{eyebrow:'Kariéra', title:'Pridajte sa k nášmu tímu',
    sub:'Hľadáme motivovaných odborníkov, s ktorými budeme ďalej rozvíjať servis transformátorov.',
    jobs:[
      {icon:'draft', h:'Konštruktér transformátorov', p:'Návrh a diagnostika transformátorov. Skúsenosti s vysokonapäťovým zariadením výhodou.'},
      {icon:'wrench', h:'Montér transformátorov', p:'Montáž, opravy a údržba transformátorov v dielni aj na mieste.'},
      {icon:'check', h:'Špecialista zabezpečenia kvality', p:'Riadenie kvality podľa noriem ISO, koordinácia a dokumentácia skúšok.'}
    ]},
  contact:{eyebrow:'Kontakt', title:'Spojte sa s nami',
    sub:'Najrýchlejšou odpoveďou je telefonát — zavolajte nám alebo napíšte správu cez formulár nižšie.',
    reach:'Naše kontakty', team:'Naši kolegovia',
    roles:{r_plant:'Vedúci prevádzky', r_tech:'Technický vedúci', r_sales:'Predaj', r_test:'Skúšobňa', r_finance:'Účtovníctvo'},
    addr:'Adresa', mail:'E-mail', phone:'Telefón',
    formTitle:'Napíšte nám', formSub:'Vyplňte formulár a náš kolega sa vám čoskoro ozve.',
    fName:'Meno', fEmail:'E-mail', fPhone:'Telefón', fSubject:'Predmet', fMsg:'Správa / Špecifikácia',
    subjectPlaceholder:'Ako vám môžeme pomôcť?', note:'Tlačidlo „Odoslať“ otvorí váš e-mailový program s vopred vyplnenou správou.'
  },
  footer:{tagline:'Diagnostika, opravy a výroba transformátorov s viac ako 30-ročnými skúsenosťami.', colServices:'Služby', colCompany:'O nás', contact:'Kontakt', rights:'Všetky práva vyhradené.'}
};

/* -------------------------------- ČEŠTINA -------------------------------- */
I18N.cs = {
  langName:'Čeština', code:'CS',
  nav:{home:'Domů', about:'O nás', services:'Služby', sales:'Prodej', career:'Kariéra', contact:'Kontakt'},
  call:'Zavolat', quote:'Žádost o nabídku', more:'Detaily', apply:'Přihlásit se', send:'Odeslat',
  hero:{eyebrow:'STUBÁN GENERÁL TRAFO ZRT.', title:'Diagnostika, opravy a výroba transformátorů',
    lead:'Více než 30 let zkušeností se servisem, opravami a výrobou transformátorů nízkého a vysokého napětí — do 120 kV / 50 000 kVA.',
    badge:'Vysokonapěťový transformátor',
    stats:[{n:'30+', l:'let zkušeností'},{n:'120 kV', l:'do'},{n:'50 000', l:'do kVA'}]},
  services:{eyebrow:'Naše služby', title:'Služby', sub:'Kompletní údržba a servis transformátorů středního a vysokého napětí.',
    items:[
      {icon:'shield', h:'Odbornost', p:'Náš zkušený tým inženýrů pracuje s nejmodernějšími diagnostickými nástroji při hodnocení stavu transformátorů.', tag:'120 kV · 50 000 kVA'},
      {icon:'search', h:'Diagnostika a zkoušky', p:'Komplexní elektrické, chemické a tepelné zkoušky pro prodloužení životnosti transformátorů.', tag:'DGA · TEPELNÉ', detail:'Kompletní elektrické zkoušky: měření izolačního odporu, analýza transformátorového oleje (DGA), měření odporu vinutí, měření zkratové impedance, zkoušky naprázdno a při zatížení, tepelné zkoušky.'},
      {icon:'wrench', h:'Opravy a renovace transformátorů', p:'Kompletní údržba a renovace transformátorů VN/SN a SN/NN, do 120 kV / 50 000 kVA.', tag:'Oprava · Renovace'},
      {icon:'drop', h:'Regenerace oleje', p:'Regenerace, odvodnění a odplynění transformátorových olejů na místě i v dílně.', tag:'Regenerace', detail:'Regenerace, odvodnění a odplynění transformátorových olejů na místě i v dílně. Výrazné prodloužení životnosti oleje moderním regeneračním zařízením.'},
      {icon:'gauge', h:'Montáž na místě', p:'Instalace, uvedení do provozu a zkušební provoz transformátorů na místě.', tag:'Instalace'},
      {icon:'calendar', h:'Smlouvy o údržbě', p:'Periodická a stavově orientovaná údržba v rámci dlouhodobých smluv.', tag:'Údržba'}
    ]},
  partners:{eyebrow:'Naši partneři'},
  certs:{eyebrow:'Certifikáty', title:'Naše certifikáty',
    items:[
      {name:'MSZ EN ISO 9001:2015', sub:'Systém managementu kvality', img:'./assets/certificates/iso-9001.jpg'},
      {name:'MSZ EN ISO 14001:2015', sub:'Environmentální management', img:'./assets/certificates/iso-14001.jpg'},
      {name:'MSZ ISO 45001:2018', sub:'Bezpečnost a ochrana zdraví při práci', img:'./assets/certificates/iso-45001.jpg'}
    ]},
  homeCta:{title:'Vyžádejte si nabídku ještě dnes', sub:'Nejrychlejší odpovědí je telefonát — zavolejte nám nebo pošlete zprávu.', btn:'Kontaktujte nás'},
  about:{eyebrow:'O nás', title:'Stubán Generál Trafo Zrt.', sub:'Diagnostika, opravy a výroba transformátorů s více než 30letými zkušenostmi.',
    leadP:'Stubán Generál Trafo Zrt. je jednou z předních maďarských společností pro servis transformátorů s více než třemi desetiletími zkušeností s vysokonapěťovými transformátory.',
    p1:'Na našem pracovišti v Győru máme moderní dílny a diagnostickou laboratoř schopnou kompletní opravy, renovace a přestavby transformátorů do 120 kV a 50 000 kVA.',
    p2:'Naši zaměstnanci mají desetiletí odborných zkušeností a průběžně se školí v aplikaci nejnovějších technologií.',
    tlTitle:'Naše milníky',
    timeline:[
      {h:'Založení společnosti — zahájení servisní činnosti transformátorů', p:'Založením společnosti byla zahájena profesionální oprava a údržba transformátorů. Zpočátku jsme se zaměřovali na menší jednotky a postupně rozšiřovali kapacitu.'},
      {h:'Zavedení systému řízení kvality ISO 9001', p:'Zavedením systému řízení kvality se naše procesy staly transparentnějšími a předvídatelnějšími, což položilo základ dlouhodobých partnerství.'},
      {h:'Zřízení diagnostické laboratoře, rozšíření služeb', p:'Zřízením moderní diagnostické laboratoře jsme rozšířili naše služby: analýza oleje, analýza plynů v oleji (DGA) a elektrická měření na jednom místě.'},
      {h:'Vstup na mezinárodní trhy, zahájení EU projektů', p:'Úspěšně jsme se otevřeli mezinárodním trhům a zúčastnili se několika významných energetických projektů Evropské unie.'}
    ],
    viewerTitle:'Interaktivní 3D model', viewerBadge:'3D zobrazení', viewerHint:'Tažením otáčejte · kolečkem přibližte'},
  sales:{
    eyebrow:'Katalog produktů',
    titleKof:'Transformátory středního napětí',
    titleEll:'Olejem izolované vysokonapěťové odpory (HFE, FANOE)',
    fAll:'Vše', fCondition:'Stav', fDesign:'Provedení', fStock:'Sklad', fMaker:'Výrobce',
    condition:{uj:'Nové', hasznalt:'Použité'}, design:{olaj:'Olejové', szaraz:'Suché'}, stock:{keszleten:'Skladem', rendelesre:'Na objednávku'},
    colDs:'Katalogový list', colKva:'Výkon', colVolt:'Napěťová úroveň', colTap:'Odbočky', colGroup:'Spojová skupina', colDesign:'Provedení', colWeight:'Hmotnost', colMaker:'Výrobce', colStock:'Sklad', colQuote:'Nabídka',
    quote:'Žádost o nabídku', empty:'Pro zvolené filtry nejsou žádné výsledky.',
    ellNamedV:'Jmenovité napětí', ellRes:'Odpor', ellPower:'Výkon'
  },
  career:{eyebrow:'Kariéra', title:'Přidejte se k našemu týmu',
    sub:'Hledáme motivované odborníky, se kterými budeme dále rozvíjet servis transformátorů.',
    jobs:[
      {icon:'draft', h:'Konstruktér transformátorů', p:'Návrh a diagnostika transformátorů. Zkušenosti s vysokonapěťovým zařízením výhodou.'},
      {icon:'wrench', h:'Montér transformátorů', p:'Montáž, opravy a údržba transformátorů v dílně i na místě.'},
      {icon:'check', h:'Specialista zajištění kvality', p:'Řízení kvality podle norem ISO, koordinace a dokumentace zkoušek.'}
    ]},
  contact:{eyebrow:'Kontakt', title:'Spojte se s námi',
    sub:'Nejrychlejší odpovědí je telefonát — zavolejte nám nebo napište zprávu přes formulář níže.',
    reach:'Naše kontakty', team:'Naši kolegové',
    roles:{r_plant:'Vedoucí provozu', r_tech:'Technický vedoucí', r_sales:'Prodej', r_test:'Zkušebna', r_finance:'Účetnictví'},
    addr:'Adresa', mail:'E-mail', phone:'Telefon',
    formTitle:'Napište nám', formSub:'Vyplňte formulář a náš kolega se vám brzy ozve.',
    fName:'Jméno', fEmail:'E-mail', fPhone:'Telefon', fSubject:'Předmět', fMsg:'Zpráva / Specifikace',
    subjectPlaceholder:'Jak vám můžeme pomoci?', note:'Tlačítko „Odeslat“ otevře váš e-mailový program s předvyplněnou zprávou.'
  },
  footer:{tagline:'Diagnostika, opravy a výroba transformátorů s více než 30letými zkušenostmi.', colServices:'Služby', colCompany:'O nás', contact:'Kontakt', rights:'Všechna práva vyhrazena.'}
};

/* =====================================================================
   4) IKONOK, PARTNEREK, ÁLLAPOT
===================================================================== */
const ICONS = {
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.5-.5-2.4z"/>',
  drop:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.8 5 12 2c-.8 3-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/>',
  gauge:'<path d="M12 14 8 9"/><circle cx="12" cy="14" r="1.5"/><path d="M3.3 17a9 9 0 1 1 17.4 0"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  draft:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  cube:'<path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
  tag:'<path d="M20 12 12 4H4v8l8 8 8-8z"/><circle cx="8" cy="8" r="1.4"/>',
  download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/>',
  stack:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  layers:'<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>'
};
function icon(name, cls){ return '<svg class="'+(cls||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[name]||'')+'</svg>'; }

const PARTNERS = [
  {src:'./assets/partners/abb.png',       alt:'ABB'},
  {src:'./assets/partners/richter.png',   alt:'Richter Gedeon'},
  {src:'./assets/partners/mol.png',       alt:'MOL'},
  {src:'./assets/partners/cg.png',        alt:'CG Electric Systems Hungary'},
  {src:'./assets/partners/eon.png',       alt:'E.ON'},
  {src:'./assets/partners/elmu-emasz.png',alt:'ELMŰ-ÉMÁSZ'},
  {src:'./assets/partners/mav.png',       alt:'MÁV'},
];

const NAV_ORDER = [
  {key:'home', route:'#/', icon:'home'},
  {key:'about', route:'#/about', icon:'info'},
  {key:'services', route:'#/services', icon:'wrench'},
  {key:'sales', route:'#/sales', icon:'tag'},
  {key:'career', route:'#/career', icon:'briefcase'},
  {key:'contact', route:'#/contact', icon:'mail'},
];

let LANG = localStorage.getItem('gt_lang') || 'hu';
if(!I18N[LANG]) LANG = 'hu';
let salesFilters = { condition:'', design:'', stock:'', maker:'' };

function t(){ return I18N[LANG]; }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* parse hash -> {path, query} */
function parseHash(){
  let h = location.hash || '#/';
  const qi = h.indexOf('?');
  let query = {};
  if(qi>=0){ new URLSearchParams(h.slice(qi+1)).forEach((v,k)=>query[k]=v); h = h.slice(0,qi); }
  return { path:h || '#/', query };
}
function goQuote(subject){ location.hash = '#/contact?subject='+encodeURIComponent(subject); }
window.goQuote = goQuote;

/* =====================================================================
   5) OLDALAK RENDERELÉSE
===================================================================== */
function sectionHead(eyebrow, title, sub){
  return '<div class="section-head"><span class="eyebrow">'+esc(eyebrow)+'</span>'+
    '<h2 class="section-title">'+esc(title)+'</h2>'+(sub?'<p class="section-sub">'+esc(sub)+'</p>':'')+'</div>';
}
const SERVICE_IMAGES = [
  './assets/services/service-1.jpg',
  './assets/services/service-2.jpg',
  './assets/services/service-3.jpg',
  './assets/services/service-4.jpg',
  './assets/services/service-5.jpg',
  './assets/services/service-6.jpg'
];
function serviceCard(s, withCta, idx){
  const img = SERVICE_IMAGES[(idx||0) % SERVICE_IMAGES.length];
  return '<article class="card card--photo">'+
    '<div class="card-photo"><img src="'+img+'" alt="'+esc(s.h)+'" loading="lazy"><span class="card-icon">'+icon(s.icon)+'</span></div>'+
    '<div class="card-body">'+
      '<span class="tag">'+esc(s.tag)+'</span>'+
      '<h3>'+esc(s.h)+'</h3>'+
      '<p>'+esc(s.detail||s.p)+'</p>'+
      (withCta?'<button class="btn-ghost card-cta" onclick="goQuote('+"'"+esc(t().quote+' – '+s.h).replace(/'/g,"\\'")+"'"+')">'+esc(t().quote)+' '+icon('arrow')+'</button>':'')+
    '</div>'+
    '</article>';
}
const CERT_LABELS = {
  hu:{view:'Megtekintés', download:'Letöltés', close:'Bezárás'},
  en:{view:'View',        download:'Download',  close:'Close'},
  de:{view:'Ansehen',     download:'Herunterladen', close:'Schließen'},
  sk:{view:'Zobraziť',    download:'Stiahnuť',  close:'Zavrieť'},
  cs:{view:'Zobrazit',    download:'Stáhnout',  close:'Zavřít'}
};
function certLabels(){ return CERT_LABELS[LANG] || CERT_LABELS.hu; }

const VIEWER_LABELS = {
  hu:{type:'Típus', view:'Nézet', tOil:'Olajszigetelésű', tDry:'Száraz', tPower:'Nagyfeszültségű', vPersp:'Perspektíva', vFront:'Elölnézet', vSide:'Oldalnézet', vTop:'Felülnézet'},
  en:{type:'Type', view:'View', tOil:'Oil-immersed', tDry:'Dry-type', tPower:'High-voltage', vPersp:'Perspective', vFront:'Front', vSide:'Side', vTop:'Top'},
  de:{type:'Typ', view:'Ansicht', tOil:'Ölgekühlt', tDry:'Trocken', tPower:'Hochspannung', vPersp:'Perspektive', vFront:'Vorne', vSide:'Seite', vTop:'Oben'},
  sk:{type:'Typ', view:'Pohľad', tOil:'Olejový', tDry:'Suchý', tPower:'Vysokonapäťový', vPersp:'Perspektíva', vFront:'Spredu', vSide:'Zboku', vTop:'Zhora'},
  cs:{type:'Typ', view:'Pohled', tOil:'Olejový', tDry:'Suchý', tPower:'Vysokonapěťový', vPersp:'Perspektiva', vFront:'Zepředu', vSide:'Zboku', vTop:'Shora'}
};
function viewerLabels(){ return VIEWER_LABELS[LANG] || VIEWER_LABELS.hu; }

function partnersStrip(){
  const slots = PARTNERS.map(p=>'<div class="logo-slot"><img src="'+p.src+'" alt="'+esc(p.alt)+'" loading="lazy"></div>').join('');
  return '<section class="partners section--tight">'+
    '<div class="container"><div style="text-align:center;margin-bottom:34px"><span class="eyebrow" style="justify-content:center">'+esc(t().partners.eyebrow)+'</span></div></div>'+
    '<div class="marquee-wrap"><div class="marquee">'+slots+slots+'</div></div>'+
    '</section>';
}
function certsSection(){
  const c=t().certs; const L=certLabels();
  return '<section class="section" id="certs"><div class="container">'+
    sectionHead(c.eyebrow, c.title)+
    '<div class="certs">'+c.items.map(x=>{
      const nm=esc(x.name).replace(/'/g,"\\'");
      return '<div class="cert">'+
        '<button class="cert-imgbtn" type="button" onclick="openLightbox(\''+x.img+'\',\''+nm+'\')" aria-label="'+esc(L.view)+': '+esc(x.name)+'">'+
          '<img src="'+x.img+'" alt="'+esc(x.name)+'" loading="lazy">'+
          '<span class="cert-zoom">'+icon('search')+'</span>'+
        '</button>'+
        '<div class="cert-name">'+esc(x.name)+'</div>'+
        '<div class="cert-sub">'+esc(x.sub)+'</div>'+
        '<div class="cert-actions">'+
          '<button class="cert-dl" type="button" onclick="openLightbox(\''+x.img+'\',\''+nm+'\')">'+icon('search')+esc(L.view)+'</button>'+
          '<a class="cert-dl" href="'+x.img+'" download>'+icon('download')+esc(L.download)+'</a>'+
        '</div>'+
      '</div>';
    }).join('')+'</div>'+
    '</div></section>';
}

/* ---------- FŐOLDAL ---------- */
function pageHome(){
  const d=t();
  const stats=d.hero.stats.map(s=>'<div class="stat"><b>'+esc(s.n)+'</b><span>'+esc(s.l)+'</span></div>').join('');
  const cards=d.services.items.map((s,i)=>serviceCard(s,false,i)).join('');
  return '<section class="hero"><div class="container"><div class="hero-grid">'+
      '<div class="hero-copy">'+
        '<span class="eyebrow">'+esc(d.hero.eyebrow)+'</span>'+
        '<h1>'+esc(d.hero.title)+'</h1>'+
        '<p class="lead">'+esc(d.hero.lead)+'</p>'+
        '<div class="hero-actions">'+
          '<a class="btn btn-primary" href="#/services">'+esc(d.nav.services)+' '+icon('arrow')+'</a>'+
          '<a class="btn btn-outline" href="#/contact">'+esc(d.quote)+'</a>'+
        '</div>'+
        '<div class="hero-stats">'+stats+'</div>'+
      '</div>'+
      '<div class="hero-visual"><img src="./assets/hero-transformer.jpg" alt="'+esc(d.hero.badge)+'"><span class="badge">'+icon('cube')+esc(d.hero.badge)+'</span></div>'+
    '</div></div></section>'+
    '<section class="section"><div class="container">'+sectionHead(d.services.eyebrow, d.services.title, d.services.sub)+'<div class="cards">'+cards+'</div>'+
      '<div class="center-cta"><a class="btn btn-outline" href="#/services">'+esc(d.services.title)+' '+icon('arrow')+'</a></div></div></section>'+
    partnersStrip()+
    certsSection()+
    '<section class="section--tight"><div class="container"><div style="background:linear-gradient(135deg,hsl(var(--primary)),hsl(var(--primary-600)));border-radius:24px;padding:56px 40px;text-align:center;color:#fff">'+
      '<h2 style="color:#fff;font-size:clamp(1.6rem,3vw,2.3rem);font-weight:800">'+esc(d.homeCta.title)+'</h2>'+
      '<p style="max-width:560px;margin:14px auto 28px;color:rgba(255,255,255,.9)">'+esc(d.homeCta.sub)+'</p>'+
      '<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">'+
        '<a class="btn" style="background:#fff;color:hsl(var(--primary))" href="tel:'+COMPANY.phoneHref+'">'+icon('phone')+esc(d.call)+'</a>'+
        '<a class="btn" style="background:rgba(255,255,255,.15);color:#fff;border:1.6px solid rgba(255,255,255,.4)" href="#/contact">'+esc(d.homeCta.btn)+'</a>'+
      '</div></div></div></section>';
}

/* ---------- CÉGISMERTETŐ (3D modellel) ---------- */
function pageAbout(){
  const d=t().about;
  const tl=d.timeline.map((m,i)=>'<div class="tl-item"><div class="tl-num">'+(i+1<10?'0':'')+(i+1)+'</div><div class="tl-body"><h4>'+esc(m.h)+'</h4><p>'+esc(m.p)+'</p></div></div>').join('');
  return '<section class="page-hero"><div class="container"><span class="eyebrow" style="justify-content:center">'+esc(d.eyebrow)+'</span><h1>'+esc(d.title)+'</h1><p>'+esc(d.sub)+'</p></div></section>'+
    '<section class="section"><div class="container"><div class="about-intro">'+
      '<div><p class="lead-p">'+esc(d.leadP)+'</p></div>'+
      '<div><p>'+esc(d.p1)+'</p><p>'+esc(d.p2)+'</p></div>'+
    '</div></div></section>'+
    '<section class="section" style="background:hsl(var(--card));border-block:1px solid hsl(var(--border))"><div class="container">'+
      '<div class="section-head"><span class="eyebrow" style="justify-content:center">'+esc(t().about.tlTitle)+'</span></div>'+
      '<div class="timeline">'+tl+'</div>'+
    '</div></section>'+
    '<section class="section"><div class="container">'+
      '<div class="section-head"><span class="eyebrow" style="justify-content:center">'+esc(d.viewerBadge)+'</span><h2 class="section-title">'+esc(d.viewerTitle)+'</h2></div>'+
      '<div class="viewer">'+
        (function(){ const V=viewerLabels(); return '<div class="viewer-controls" id="viewerControls">'+
          '<div class="vc-row"><span class="vc-label">'+esc(V.type)+'</span><div class="vc-pills">'+
            '<button class="vc-btn active" data-vtype="olaj">'+esc(V.tOil)+'</button>'+
            '<button class="vc-btn" data-vtype="szaraz">'+esc(V.tDry)+'</button>'+
            '<button class="vc-btn" data-vtype="nagy">'+esc(V.tPower)+'</button>'+
          '</div></div>'+
          '<div class="vc-row"><span class="vc-label">'+esc(V.view)+'</span><div class="vc-pills">'+
            '<button class="vc-btn active" data-vview="persp">'+esc(V.vPersp)+'</button>'+
            '<button class="vc-btn" data-vview="front">'+esc(V.vFront)+'</button>'+
            '<button class="vc-btn" data-vview="side">'+esc(V.vSide)+'</button>'+
            '<button class="vc-btn" data-vview="top">'+esc(V.vTop)+'</button>'+
          '</div></div>'+
        '</div>'; })()+
        '<div class="viewer-stage" id="viewer3d"><div class="viewer-badge">'+icon('cube')+esc(d.viewerBadge)+'</div><div class="viewer-loading" id="viewerLoading">3D…</div></div>'+
        '<p class="viewer-hint">'+icon('cube')+esc(d.viewerHint)+'</p>'+
      '</div>'+
    '</div></section>'+
    certsSection();
}

/* ---------- SZOLGÁLTATÁSOK ---------- */
function pageServices(){
  const d=t();
  const cards=d.services.items.map((s,i)=>serviceCard(s,true,i)).join('');
  return '<section class="page-hero"><div class="container"><span class="eyebrow" style="justify-content:center">'+esc(d.services.eyebrow)+'</span><h1>'+esc(d.services.title)+'</h1><p>'+esc(d.services.sub)+'</p></div></section>'+
    '<section class="section"><div class="container"><div class="cards">'+cards+'</div>'+
      '<div class="center-cta"><a class="btn btn-primary" href="#/contact">'+esc(d.quote)+' '+icon('arrow')+'</a></div>'+
    '</div></section>';
}

/* ---------- ÉRTÉKESÍTÉS (termékkatalógus) ---------- */
function distinct(arr){ return [...new Set(arr)]; }
function kofProducts(){ return PRODUCTS.filter(p=>p.category==='kof'); }
function ellProducts(){ return PRODUCTS.filter(p=>p.category==='ell'); }
const ELL_WORD = {hu:'ellenállás', en:'resistor', de:'Widerstand', sk:'odpor', cs:'odpor'};

function applyFilters(list){
  const f=salesFilters;
  return list.filter(p=>{
    if(f.condition && p.condition!==f.condition) return false;
    if(f.design && p.design!==f.design) return false;
    if(f.stock && p.stock!==f.stock) return false;
    if(f.maker && p.maker!==f.maker) return false;
    return true;
  });
}
function stockPill(c){ const s=t().sales; return '<span class="pill '+(c==='keszleten'?'stock-in':'stock-order')+'">'+esc(s.stock[c])+'</span>'; }

/* --- vízszintes, egyválasztós szűrő-sáv --- */
function pillGroup(label, key, options){
  const pills=options.map(o=>'<button class="fpill'+((salesFilters[key]||'')===o.v?' active':'')+'" data-fkey="'+key+'" data-fval="'+esc(o.v)+'">'+esc(o.label)+'</button>').join('');
  return '<div class="filter-row"><span class="filter-label">'+esc(label)+'</span><div class="fpills">'+pills+'</div></div>';
}
function buildFilterBar(){
  const s=t().sales;
  const makers=distinct(kofProducts().map(p=>p.maker));
  let h='<div class="filter-bar">';
  h+=pillGroup(s.fCondition,'condition',[{v:'',label:s.fAll},{v:'uj',label:s.condition.uj},{v:'hasznalt',label:s.condition.hasznalt}]);
  h+=pillGroup(s.fDesign,'design',[{v:'',label:s.fAll},{v:'olaj',label:s.design.olaj},{v:'szaraz',label:s.design.szaraz}]);
  h+=pillGroup(s.fStock,'stock',[{v:'',label:s.fAll},{v:'keszleten',label:s.stock.keszleten},{v:'rendelesre',label:s.stock.rendelesre}]);
  h+=pillGroup(s.fMaker,'maker',[{v:'',label:s.fAll}].concat(makers.map(m=>({v:m,label:m}))));
  h+='</div>';
  return h;
}

/* --- KÖF táblázat --- */
function adatlapCell(p){
  const s=t().sales;
  if(p.datasheet) return '<a class="ds-link" href="'+esc(p.datasheet)+'" target="_blank" rel="noopener">'+icon('draft')+esc(s.colDs)+'</a>';
  return '<span class="ds-empty">'+icon('draft')+'—</span>';
}
function quoteLink(p){
  const subj=(p.kva+' kVA · '+p.voltage)+' – '+t().sales.quote;
  return '<button class="row-quote" onclick="goQuote(\''+subj.replace(/'/g,"\\'")+'\')">'+esc(t().sales.colQuote)+' '+icon('arrow')+'</button>';
}
function buildKofTable(){
  const s=t().sales;
  const rows=applyFilters(kofProducts());
  const head='<tr><th>'+esc(s.colDs)+'</th><th>'+esc(s.colKva)+'</th><th>'+esc(s.colVolt)+'</th><th>'+esc(s.colTap)+'</th><th>'+esc(s.colGroup)+'</th><th>'+esc(s.colDesign)+'</th><th>'+esc(s.colWeight)+'</th><th>'+esc(s.colMaker)+'</th><th>'+esc(s.colStock)+'</th><th>'+esc(s.colQuote)+'</th></tr>';
  let body=rows.map(p=>'<tr>'+
    '<td>'+adatlapCell(p)+'</td>'+
    '<td class="kva">'+esc(p.kva)+' kVA</td>'+
    '<td>'+esc(p.voltage)+'</td>'+
    '<td>'+esc(p.tap)+'</td>'+
    '<td>'+esc(p.group)+'</td>'+
    '<td>'+esc(s.design[p.design])+'</td>'+
    '<td>'+esc(p.weight)+' kg</td>'+
    '<td>'+esc(p.maker)+'</td>'+
    '<td>'+stockPill(p.stock)+'</td>'+
    '<td class="col-quote">'+quoteLink(p)+'</td>'+
  '</tr>').join('');
  if(!rows.length) body='<tr><td colspan="10" class="empty-row">'+esc(s.empty)+'</td></tr>';
  return '<div class="table-wrap"><div class="catalog-scroll"><table class="catalog"><thead>'+head+'</thead><tbody>'+body+'</tbody></table></div></div>';
}

/* --- HFE / FANOE kártyák --- */
function ellCards(){
  const s=t().sales; const w=ELL_WORD[LANG]||ELL_WORD.hu;
  return '<div class="ell-cards">'+ellProducts().map(p=>{
    const subj=(p.type+' '+w+' · '+p.ratedV)+' – '+s.quote;
    return '<article class="ell-card">'+
      '<div class="ell-head"><div class="ell-icon">'+icon('stack')+'</div>'+
        '<div><div class="ell-name">'+esc(p.type)+' '+esc(w)+'</div>'+
        '<div class="ell-sub">'+esc(s.condition[p.condition])+' · '+esc(s.stock[p.stock])+'</div></div></div>'+
      '<div class="ell-specs">'+
        '<div><span>'+esc(s.ellNamedV)+'</span><b>'+esc(p.ratedV)+'</b></div>'+
        '<div><span>'+esc(s.ellRes)+'</span><b>'+esc(p.resistance)+'</b></div>'+
        '<div><span>'+esc(s.ellPower)+'</span><b>'+esc(p.power)+'</b></div>'+
      '</div>'+
      '<button class="btn btn-outline ell-cta" onclick="goQuote(\''+subj.replace(/'/g,"\\'")+'\')">'+esc(s.quote)+' '+icon('arrow')+'</button>'+
    '</article>';
  }).join('')+'</div>';
}

function pageSales(){
  const s=t().sales;
  return '<section class="section"><div class="container">'+
      '<div class="section-head-left"><span class="eyebrow">'+esc(s.eyebrow)+'</span><h2 class="section-title">'+esc(s.titleKof)+'</h2></div>'+
      buildFilterBar()+
      '<div id="salesTable">'+buildKofTable()+'</div>'+
    '</div></section>'+
    '<section class="section section-alt"><div class="container">'+
      '<div class="section-head-left"><span class="eyebrow">'+esc(s.eyebrow)+'</span><h2 class="section-title">'+esc(s.titleEll)+'</h2></div>'+
      ellCards()+
    '</div></section>';
}
function refreshKof(){ const tb=document.getElementById('salesTable'); if(tb) tb.innerHTML=buildKofTable(); }
function bindSales(){
  document.querySelectorAll('.fpill').forEach(b=>b.onclick=()=>{
    const k=b.dataset.fkey, v=b.dataset.fval;
    salesFilters[k]=v;
    document.querySelectorAll('.fpill[data-fkey="'+k+'"]').forEach(x=>x.classList.toggle('active', x.dataset.fval===v));
    refreshKof();
  });
}

/* ---------- KARRIER ---------- */
function pageCareer(){
  const d=t().career;
  const jobs=d.jobs.map(j=>'<article class="job"><div class="icon">'+icon(j.icon)+'</div><h3>'+esc(j.h)+'</h3><p>'+esc(j.p)+'</p><button class="btn-ghost" onclick="goQuote('+"'"+esc(t().apply+' – '+j.h).replace(/'/g,"\\'")+"'"+')">'+esc(t().apply)+' '+icon('arrow')+'</button></article>').join('');
  return '<section class="page-hero"><div class="container"><span class="eyebrow" style="justify-content:center">'+esc(d.eyebrow)+'</span><h1>'+esc(d.title)+'</h1><p>'+esc(d.sub)+'</p></div></section>'+
    '<section class="section"><div class="container"><div class="jobs">'+jobs+'</div></div></section>';
}

/* ---------- KAPCSOLAT ---------- */
function pageContact(query){
  const d=t().contact;
  const people=CONTACTS.map(c=>'<div class="person"><div class="role">'+esc(d.roles[c.roleKey]||c.roleKey)+'</div><div class="pname">'+esc(c.name)+'</div>'+
    '<a href="tel:'+esc(c.phone.replace(/\s/g,''))+'">'+icon('phone')+esc(c.phone)+'</a>'+
    '<a href="mailto:'+esc(c.email)+'">'+icon('mail')+esc(c.email)+'</a></div>').join('');
  const subj = query && query.subject ? query.subject : '';
  return '<section class="page-hero"><div class="container"><span class="eyebrow" style="justify-content:center">'+esc(d.eyebrow)+'</span><h1>'+esc(d.title)+'</h1><p>'+esc(d.sub)+'</p></div></section>'+
    '<section class="section"><div class="container"><div class="contact-layout">'+
      '<div>'+
        '<div class="contact-head-card">'+
          '<div class="line-lg">'+icon('pin')+'<div><b>'+esc(d.addr)+'</b><span>'+esc(COMPANY.address)+'</span></div></div>'+
          '<div class="line-lg">'+icon('mail')+'<div><b>'+esc(d.mail)+'</b><span><a href="mailto:'+COMPANY.email+'">'+esc(COMPANY.email)+'</a></span></div></div>'+
          '<div class="line-lg">'+icon('phone')+'<div><b>'+esc(d.phone)+'</b><span><a href="tel:'+COMPANY.phoneHref+'">'+esc(COMPANY.phoneDisplay)+'</a></span></div></div>'+
        '</div>'+
        '<h4 style="margin:26px 0 0;font-size:1rem;font-weight:700">'+esc(d.team)+'</h4>'+
        '<div class="contact-people">'+people+'</div>'+
      '</div>'+
      '<div class="form-card"><h3>'+esc(d.formTitle)+'</h3><p class="form-sub">'+esc(d.formSub)+'</p>'+
        '<div class="form-row">'+
          '<div class="field"><label>'+esc(d.fName)+'</label><input id="cfName" type="text"></div>'+
          '<div class="field"><label>'+esc(d.fPhone)+'</label><input id="cfPhone" type="tel"></div>'+
        '</div>'+
        '<div class="field"><label>'+esc(d.fEmail)+'</label><input id="cfEmail" type="email"></div>'+
        '<div class="field"><label>'+esc(d.fSubject)+'</label><input id="cfSubject" type="text" placeholder="'+esc(d.subjectPlaceholder)+'" value="'+esc(subj)+'"></div>'+
        '<div class="field"><label>'+esc(d.fMsg)+'</label><textarea id="cfMsg"></textarea></div>'+
        '<button class="btn btn-primary" id="cfSend" style="width:100%">'+esc(t().send)+' '+icon('arrow')+'</button>'+
        '<p class="form-note">'+esc(d.note)+'</p>'+
      '</div>'+
    '</div></div></section>';
}
function bindContact(){
  const btn=document.getElementById('cfSend'); if(!btn) return;
  btn.onclick=()=>{
    const name=(document.getElementById('cfName').value||'').trim();
    const phone=(document.getElementById('cfPhone').value||'').trim();
    const email=(document.getElementById('cfEmail').value||'').trim();
    const subject=(document.getElementById('cfSubject').value||'').trim() || 'Kapcsolatfelvétel';
    const msg=(document.getElementById('cfMsg').value||'').trim();
    const d=t().contact;
    const body=[d.fName+': '+name, d.fPhone+': '+phone, d.fEmail+': '+email, '', msg].join('\n');
    window.location.href='mailto:'+COMPANY.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  };
}

/* =====================================================================
   6) FEJLÉC / LÁBLÉC / NYELVVÁLTÓ / MOBILMENÜ / ROUTER
===================================================================== */
function currentPath(){ return parseHash().path; }
function renderNav(){
  const d=t(); const cur=currentPath();
  const pill=document.getElementById('navPill');
  const mob=document.getElementById('mobileNav');
  const items=NAV_ORDER.map(n=>({...n, label:d.nav[n.key]}));
  pill.innerHTML=items.map(n=>'<a href="'+n.route+'" class="'+(n.route===cur?'active':'')+'">'+esc(n.label)+'</a>').join('');
  mob.innerHTML=items.map(n=>'<a href="'+n.route+'" class="'+(n.route===cur?'active':'')+'">'+icon(n.icon)+esc(n.label)+'</a>').join('');
  document.querySelectorAll('[data-i="call"]').forEach(el=>el.textContent=d.call);
}
function renderLang(){
  document.getElementById('langCode').textContent=t().code;
  document.getElementById('langLabel').textContent=t().langName;
  const menu=document.getElementById('langMenu');
  const mm=document.getElementById('mmLangs');
  const order=['hu','en','de','sk','cs'];
  menu.innerHTML=order.map(l=>'<button data-lang="'+l+'" class="'+(l===LANG?'sel':'')+'" role="menuitem"><span class="code">'+I18N[l].code+'</span>'+esc(I18N[l].langName)+'</button>').join('');
  mm.innerHTML=order.map(l=>'<button data-lang="'+l+'" class="'+(l===LANG?'sel':'')+'">'+I18N[l].code+'</button>').join('');
  menu.querySelectorAll('button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
  mm.querySelectorAll('button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
}
function setLang(l){
  if(!I18N[l]) return;
  LANG=l; localStorage.setItem('gt_lang', l);
  document.documentElement.lang=l;
  document.getElementById('langWrap').classList.remove('open');
  closeMobile();
  render();
}
function renderFooter(){
  const d=t(); const f=d.footer;
  const servicesLinks='<a href="#/services">'+esc(d.nav.services)+'</a><a href="#/sales">'+esc(d.nav.sales)+'</a><a href="#/contact">'+esc(d.nav.contact)+'</a>';
  const companyLinks='<a href="#/about">'+esc(d.nav.about)+'</a><a href="#/career">'+esc(d.nav.career)+'</a><a href="#/">'+esc(d.nav.home)+'</a>';
  document.getElementById('footer').innerHTML='<div class="container">'+
    '<div class="footer-grid">'+
      '<div class="footer-brand"><div class="fb-top"><img class="footer-logo" src="./assets/logo.png" alt="Stubán Generál Trafo Zrt. logó"><b>Stubán Generál Trafo Zrt.</b></div><p>'+esc(f.tagline)+'</p></div>'+
      '<div class="footer-col"><h5>'+esc(f.colServices)+'</h5>'+servicesLinks+'</div>'+
      '<div class="footer-col"><h5>'+esc(f.colCompany)+'</h5>'+companyLinks+'</div>'+
      '<div class="footer-col"><h5>'+esc(f.contact)+'</h5>'+
        '<div class="fl">'+icon('pin')+esc(COMPANY.address)+'</div>'+
        '<a href="tel:'+COMPANY.phoneHref+'">'+icon('phone')+esc(COMPANY.phoneDisplay)+'</a>'+
        '<a href="mailto:'+COMPANY.email+'">'+icon('mail')+esc(COMPANY.email)+'</a>'+
      '</div>'+
    '</div>'+
    '<div class="footer-bottom"><span>© '+new Date().getFullYear()+' Stubán Generál Trafo Zrt. '+esc(f.rights)+'</span><span>Győr, Hungary</span></div>'+
  '</div>';
}
function openMobile(){ document.getElementById('mobileMenu').classList.add('open'); document.body.style.overflow='hidden'; }
function closeMobile(){ document.getElementById('mobileMenu').classList.remove('open'); document.body.style.overflow=''; }

const ROUTES={ '#/':pageHome, '#/about':pageAbout, '#/services':pageServices, '#/sales':pageSales, '#/career':pageCareer, '#/contact':pageContact };
function render(){
  const {path, query}=parseHash();
  const fn=ROUTES[path]||pageHome;
  const app=document.getElementById('app');
  app.innerHTML='<div class="fade-in">'+fn(query)+'</div>';
  renderNav(); renderLang(); renderFooter();
  window.scrollTo(0,0);
  // page-specific bindings
  if(path==='#/sales') bindSales();
  if(path==='#/contact') bindContact();
  if(path==='#/about') initViewer();
}

/* init */
document.documentElement.lang=LANG;
document.getElementById('langBtn').onclick=(e)=>{ e.stopPropagation(); document.getElementById('langWrap').classList.toggle('open'); };
document.addEventListener('click',()=>document.getElementById('langWrap').classList.remove('open'));
document.getElementById('hamburger').onclick=openMobile;
document.getElementById('mmClose').onclick=closeMobile;
document.getElementById('mobileMenu').addEventListener('click',(e)=>{ if(e.target.tagName==='A') closeMobile(); });

/* ---------- Lightbox (tanúsítványok nagyítása + letöltése) ---------- */
function openLightbox(src, title){
  const lb=document.getElementById('lightbox');
  const img=document.getElementById('lbImg');
  const dl=document.getElementById('lbDownload');
  document.getElementById('lbTitle').textContent=title||'';
  img.src=src; img.alt=title||'';
  dl.href=src;
  const base=(src.split('/').pop()||'tanusitvany.jpg');
  dl.setAttribute('download', base);
  const L=certLabels();
  document.getElementById('lbDownloadLabel').textContent=L.download;
  document.getElementById('lbCloseLabel').textContent=L.close;
  lb.classList.add('open');
  document.body.style.overflow='hidden';
}
function closeLightbox(){
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow='';
}
window.openLightbox=openLightbox; window.closeLightbox=closeLightbox;
document.getElementById('lbClose').onclick=closeLightbox;
document.getElementById('lightbox').addEventListener('click',(e)=>{ if(e.target.id==='lightbox') closeLightbox(); });
document.addEventListener('keydown',(e)=>{ if(e.key==='Escape') closeLightbox(); });

window.addEventListener('hashchange', render);
render();

/* =====================================================================
   7) INTERAKTÍV 3D TRANSZFORMÁTOR MODELL  (Three.js, eljárásos felépítés)
===================================================================== */
let viewerRAF=null;
function initViewer(){
  const stage=document.getElementById('viewer3d');
  if(!stage) return;
  const loading=document.getElementById('viewerLoading');
  if(typeof THREE==='undefined'){ if(loading) loading.textContent='A 3D modell nem tölthető be.'; return; }
  if(viewerRAF) cancelAnimationFrame(viewerRAF);
  stage.querySelectorAll('canvas').forEach(c=>c.remove());

  const W=()=>stage.clientWidth, H=()=>stage.clientHeight;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(38, W()/H(), 0.1, 100);
  const renderer=new THREE.WebGLRenderer({antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(W(),H());
  renderer.outputEncoding=THREE.sRGBEncoding;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.05;
  stage.appendChild(renderer.domElement);

  // világítás
  scene.add(new THREE.HemisphereLight(0xcfe0f5, 0x2a3242, 0.85));
  const key=new THREE.DirectionalLight(0xffffff, 1.15); key.position.set(6,10,7); scene.add(key);
  const fill=new THREE.DirectionalLight(0x9db8dd, 0.5); fill.position.set(-7,4,-5); scene.add(fill);
  const rim=new THREE.DirectionalLight(0x76c1ff, 0.4); rim.position.set(0,3,-9); scene.add(rim);

  // anyagok
  const steel   = new THREE.MeshStandardMaterial({color:0x8793a1, metalness:0.65, roughness:0.45});
  const steelDk = new THREE.MeshStandardMaterial({color:0x5f6b78, metalness:0.7,  roughness:0.5});
  const lid     = new THREE.MeshStandardMaterial({color:0x9aa6b3, metalness:0.6,  roughness:0.4});
  const porcelain=new THREE.MeshStandardMaterial({color:0xe9ede6, metalness:0.1,  roughness:0.35});
  const copper  = new THREE.MeshStandardMaterial({color:0xc98a52, metalness:0.85, roughness:0.4});
  const dark    = new THREE.MeshStandardMaterial({color:0x3a4250, metalness:0.5, roughness:0.6});
  const resin   = new THREE.MeshStandardMaterial({color:0x39474d, metalness:0.15, roughness:0.72});
  const coreMat = new THREE.MeshStandardMaterial({color:0x6a7078, metalness:0.85, roughness:0.35});

  function makeBushing(x,z,height,r,baseY){
    const g=new THREE.Group();
    const discs=Math.max(3,Math.round(height/0.28));
    for(let i=0;i<discs;i++){
      const rr=r*(1-i/discs*0.35);
      const d=new THREE.Mesh(new THREE.CylinderGeometry(rr,rr*1.12,height/discs*0.9,16), porcelain);
      d.position.set(x, baseY+i*(height/discs), z); g.add(d);
    }
    const term=new THREE.Mesh(new THREE.CylinderGeometry(r*0.32,r*0.32,0.3,10), copper);
    term.position.set(x, baseY+height+0.1, z); g.add(term);
    return g;
  }
  function radiatorBank(g, tankW, tankH, side, fins, depth){
    const spacing=tankW/(fins+1);
    for(let i=0;i<fins;i++){
      const fin=new THREE.Mesh(new THREE.BoxGeometry(0.13,tankH*0.8,depth), steelDk);
      fin.position.set(-tankW/2+spacing*(i+1), tankH/2+0.35, side*(tankD_hidden.v/2+depth*0.55)); g.add(fin);
    }
    [tankH*0.8/2,-tankH*0.8/2].forEach(oy=>{
      const pipe=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,tankW*0.88,10), steelDk);
      pipe.rotation.z=Math.PI/2; pipe.position.set(0, tankH/2+0.35+oy, side*(tankD_hidden.v/2+depth*0.55)); g.add(pipe);
    });
  }
  const tankD_hidden={v:2.2}; // aktuális tartálymélység a radiátorokhoz

  /* ---- 1) OLAJSZIGETELÉSŰ (olajos) transzformátor ---- */
  function buildOil(){
    const g=new THREE.Group();
    const tankW=4.2, tankH=2.6, tankD=2.2; tankD_hidden.v=tankD;
    g.add(mesh(new THREE.BoxGeometry(tankW,tankH,tankD), steel, 0, tankH/2+0.35, 0));
    g.add(mesh(new THREE.BoxGeometry(tankW+0.14,0.22,tankD+0.14), lid, 0, tankH+0.35, 0));
    radiatorBank(g, tankW, tankH, 1, 9, 0.9); radiatorBank(g, tankW, tankH, -1, 9, 0.9);
    const cons=mesh(new THREE.CylinderGeometry(0.42,0.42,tankW*0.66,20), steel, -0.2, tankH+0.95, tankD/2-0.1); cons.rotation.z=Math.PI/2; g.add(cons);
    [-1,0,1].forEach(k=>g.add(makeBushing(k*tankW*0.26, tankD*0.22, 1.5, 0.26, tankH+0.46)));
    [-1,0,1].forEach(k=>g.add(makeBushing(k*tankW*0.2, -tankD*0.24, 0.8, 0.2, tankH+0.46)));
    g.add(mesh(new THREE.BoxGeometry(tankW+0.3,0.35,tankD+0.7), steelDk, 0, 0.17, 0));
    [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sx,sz])=>{ const w=mesh(new THREE.CylinderGeometry(0.22,0.22,0.16,14), dark, sx*tankW*0.32, 0, sz*(tankD/2+0.25)); w.rotation.x=Math.PI/2; g.add(w); });
    g.add(mesh(new THREE.BoxGeometry(0.5,1.3,0.9), lid, tankW/2+0.3, 0.95, 0));
    g.add(mesh(new THREE.BoxGeometry(0.02,0.5,0.7), new THREE.MeshStandardMaterial({color:0x25405f, metalness:0.4, roughness:0.5}), -tankW/2-0.01, tankH*0.55, 0));
    return g;
  }

  /* ---- 2) SZÁRAZ (öntött gyantás) transzformátor ---- */
  function buildDry(){
    const g=new THREE.Group();
    const baseW=4.0, baseD=1.6, colH=2.7, colR=0.56;
    g.add(mesh(new THREE.BoxGeometry(baseW,0.3,baseD), steelDk, 0, 0.15, 0));
    [-1,1].forEach(s=>g.add(mesh(new THREE.BoxGeometry(baseW+0.4,0.18,0.22), steelDk, 0, 0.09, s*baseD*0.32)));
    const xs=[-1,0,1].map(k=>k*baseW*0.3);
    xs.forEach(x=>{
      g.add(mesh(new THREE.CylinderGeometry(colR,colR,colH,28), resin, x, 0.3+colH/2, 0));
      for(let i=1;i<=3;i++) g.add(mesh(new THREE.CylinderGeometry(colR+0.05,colR+0.05,0.08,28), resin, x, 0.3+colH*(i/4), 0));
      g.add(mesh(new THREE.CylinderGeometry(0.09,0.09,0.5,12), copper, x, 0.3+colH+0.25, 0));
      g.add(mesh(new THREE.BoxGeometry(0.16,0.16,0.4), copper, x, 0.6, baseD*0.42));
    });
    [0.3+colH+0.06, 0.42].forEach(y=>g.add(mesh(new THREE.BoxGeometry(baseW*0.86,0.18,0.34), coreMat, 0, y, 0)));
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([sx,sz])=>g.add(mesh(new THREE.CylinderGeometry(0.05,0.05,colH+0.2,8), coreMat, sx*baseW*0.42, 0.3+colH/2+0.05, sz*0.16)));
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([sx,sz])=>g.add(mesh(new THREE.BoxGeometry(0.3,0.12,0.3), steelDk, sx*baseW*0.42, 0.06, sz*baseD*0.36)));
    return g;
  }

  /* ---- 3) NAGYFESZÜLTSÉGŰ teljesítménytranszformátor ---- */
  function buildPower(){
    const g=new THREE.Group();
    const tankW=4.8, tankH=3.0, tankD=2.4; tankD_hidden.v=tankD;
    g.add(mesh(new THREE.BoxGeometry(tankW,tankH,tankD), steel, 0, tankH/2+0.4, 0));
    g.add(mesh(new THREE.BoxGeometry(tankW+0.16,0.24,tankD+0.16), lid, 0, tankH+0.4, 0));
    radiatorBank(g, tankW, tankH+0.4, 1, 13, 1.05); radiatorBank(g, tankW, tankH+0.4, -1, 13, 1.05);
    g.add(mesh(new THREE.BoxGeometry(tankW*0.7,0.5,0.8), lid, 0, tankH+0.65, tankD*0.18));
    [-1,0,1].forEach(k=>g.add(makeBushing(k*tankW*0.24, tankD*0.18, 2.2, 0.3, tankH+0.9)));
    [-1,0,1].forEach(k=>g.add(makeBushing(k*tankW*0.2, -tankD*0.28, 1.0, 0.22, tankH+0.5)));
    const cons=mesh(new THREE.CylinderGeometry(0.5,0.5,tankW*0.7,20), steel, 0, tankH+1.2, -tankD*0.12); cons.rotation.z=Math.PI/2; g.add(cons);
    g.add(mesh(new THREE.BoxGeometry(tankW+0.4,0.4,tankD+0.8), steelDk, 0, 0.2, 0));
    [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sx,sz])=>{ const w=mesh(new THREE.CylinderGeometry(0.26,0.26,0.18,14), dark, sx*tankW*0.34, 0, sz*(tankD/2+0.3)); w.rotation.x=Math.PI/2; g.add(w); });
    g.add(mesh(new THREE.BoxGeometry(0.55,1.5,1.0), lid, tankW/2+0.35, 1.1, 0));
    return g;
  }

  function mesh(geo,mat,x,y,z){ const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); return m; }

  // lágy talajárnyék
  const shadowCanvas=document.createElement('canvas'); shadowCanvas.width=shadowCanvas.height=256;
  const sctx=shadowCanvas.getContext('2d');
  const grad=sctx.createRadialGradient(128,128,10,128,128,128);
  grad.addColorStop(0,'rgba(0,0,0,0.5)'); grad.addColorStop(1,'rgba(0,0,0,0)');
  sctx.fillStyle=grad; sctx.fillRect(0,0,256,256);
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(9,7), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas), transparent:true, depthWrite:false}));
  shadow.rotation.x=-Math.PI/2; scene.add(shadow);

  let modelGroup=null;
  function loadModel(type){
    if(modelGroup){ scene.remove(modelGroup); modelGroup.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); }
    modelGroup = type==='szaraz'?buildDry():(type==='nagy'?buildPower():buildOil());
    const box=new THREE.Box3().setFromObject(modelGroup);
    const center=box.getCenter(new THREE.Vector3());
    const size=box.getSize(new THREE.Vector3());
    modelGroup.position.sub(center);
    scene.add(modelGroup);
    shadow.position.y=-size.y/2-0.05;
    shadow.scale.set(Math.max(0.8,size.x/6), Math.max(0.8,size.z/5), 1);
  }

  // kamera + vezérlés
  let yaw=0.7, pitch=0.3, dist=13, tYaw=0.7, tPitch=0.3, tDist=13, autoRotate=true, dragging=false, lastX=0, lastY=0;
  function clampV(){ tPitch=Math.max(-0.25,Math.min(1.45,tPitch)); tDist=Math.max(7,Math.min(22,tDist)); }
  function updateCam(){
    camera.position.set(Math.sin(yaw)*Math.cos(pitch)*dist, Math.max(0.3,Math.sin(pitch)*dist), Math.cos(yaw)*Math.cos(pitch)*dist);
    camera.lookAt(0,0,0);
  }
  function setView(name){
    autoRotate=(name==='persp');
    if(name==='persp'){ tYaw=0.7; tPitch=0.3; tDist=13; }
    else if(name==='front'){ tYaw=0; tPitch=0.06; tDist=13; }
    else if(name==='side'){ tYaw=Math.PI/2; tPitch=0.06; tDist=13; }
    else if(name==='top'){ tYaw=0.0001; tPitch=1.42; tDist=14; }
  }

  loadModel('olaj'); setView('persp'); updateCam();
  if(loading) loading.style.display='none';

  // vezérlőgombok
  const controls=document.getElementById('viewerControls');
  if(controls){
    controls.querySelectorAll('[data-vtype]').forEach(b=>b.onclick=()=>{ controls.querySelectorAll('[data-vtype]').forEach(x=>x.classList.toggle('active',x===b)); loadModel(b.dataset.vtype); });
    controls.querySelectorAll('[data-vview]').forEach(b=>b.onclick=()=>{ controls.querySelectorAll('[data-vview]').forEach(x=>x.classList.toggle('active',x===b)); setView(b.dataset.vview); });
  }

  function down(x,y){ dragging=true; autoRotate=false; lastX=x; lastY=y; }
  function move(x,y){ if(!dragging) return; tYaw-=(x-lastX)*0.008; tPitch+=(y-lastY)*0.006; clampV(); yaw=tYaw; pitch=tPitch; lastX=x; lastY=y; }
  function up(){ dragging=false; }
  renderer.domElement.addEventListener('mousedown',e=>down(e.clientX,e.clientY));
  window.addEventListener('mousemove',e=>move(e.clientX,e.clientY));
  window.addEventListener('mouseup',up);
  renderer.domElement.addEventListener('touchstart',e=>{ if(e.touches[0]) down(e.touches[0].clientX,e.touches[0].clientY); },{passive:true});
  renderer.domElement.addEventListener('touchmove',e=>{ if(e.touches[0]) move(e.touches[0].clientX,e.touches[0].clientY); },{passive:true});
  renderer.domElement.addEventListener('touchend',up);
  renderer.domElement.addEventListener('wheel',e=>{ e.preventDefault(); tDist+=e.deltaY*0.012; clampV(); },{passive:false});

  function resize(){ if(!document.body.contains(stage)) return; camera.aspect=W()/H(); camera.updateProjectionMatrix(); renderer.setSize(W(),H()); }
  window.addEventListener('resize',resize);

  function loop(){
    if(!document.body.contains(stage)){ cancelAnimationFrame(viewerRAF); return; }
    if(autoRotate && !dragging) tYaw+=0.0035;
    yaw+=(tYaw-yaw)*0.12; pitch+=(tPitch-pitch)*0.12; dist+=(tDist-dist)*0.12;
    updateCam();
    renderer.render(scene,camera);
    viewerRAF=requestAnimationFrame(loop);
  }
  loop();
}
