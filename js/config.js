/* =====================================================================
   TISBMUN XXVI: settings you update as things are confirmed.
   Paths are from the site's top folder, e.g. "docs/unsc-background-guide.pdf".
   Use null for anything not ready yet; the site shows "Coming soon".
   ===================================================================== */
window.TISBMUN = {

  /* Registration link. Every Register button on the site uses this. */
  registrationUrl: "https://events.tisb.org/mun/",

  /* Conference documents shown on the home page */
  documents: [
    { title: "Rules of Procedure", file: null },
    { title: "Code of Conduct",    file: null },
    { title: "Delegate Resources", file: null },
    { title: "Brochure",           file: null },
    { title: "Schedule",           file: null },
  ],

  /* Per committee: agenda text, background guide PDF, country matrix PDF */
  committees: {
    aippm:    { agenda: "Electoral reforms and the independence of the Election Commission", guide: null, matrix: null },
    copuos:   { agenda: "Establishing an international framework for the safety, rights and liability of private individuals in commercial human spaceflight", guide: null, matrix: null },
    ecosoc:   { agenda: "Addressing the SDG financing gap in an era of declining aid, with special emphasis on domestic resource mobilisation and international tax cooperation", guide: null, matrix: null },
    disec:    { agenda: "Addressing the military use of artificial intelligence and autonomous weapons systems and its implications for international peace and security", guide: null, matrix: null },
    unhrc:    { agenda: "Addressing the human rights crisis in Haiti, with emphasis on the protection of civilians, accountability for abuses, and safeguarding civic and political rights", guide: null, matrix: null },
    unsc:     { agenda: "The proliferation of armed groups in eastern Democratic Republic of the Congo", guide: null, matrix: null },
    hcc:      { agenda: "The Roman Succession Crisis of 193 AD", guide: null, matrix: null },
    ccc:      { agenda: "To be announced", guide: null, matrix: null },
    starwars: { agenda: "Assessing the Emergency Powers granted to Supreme Chancellor Palpatine", guide: null, matrix: null },
  },
};
