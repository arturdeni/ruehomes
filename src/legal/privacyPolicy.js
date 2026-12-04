// src/legal/privacyPolicy.js
// Política de Privacidad de Rue Homes (versión 4 de diciembre de 2026).
// Única fuente del texto: la usan la página /politica-privacidad y el modal del footer.
// El castellano es el texto original facilitado por el cliente; el catalán es su traducción.
// Los enlaces con data-legal="Cookies" abren la Política de Cookies en el modal legal.

const EMAIL = `<a href="mailto:info@ruehomes.com">info@ruehomes.com</a>`;
const PHONE = `<a href="tel:+34642709257">+34 642 70 92 57</a>`;
const VALLES_EMAIL = `<a href="mailto:info@vallesfinance.com">info@vallesfinance.com</a>`;
const FORM_URL = `<a href="https://ruehomes-formulario.ikigaidigitals.com" target="_blank" rel="noopener noreferrer">ruehomes-formulario.ikigaidigitals.com</a>`;
const AEPD_URL = `<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>`;

const table = (headers, rows) => `
      <div class="legal-table-wrap">
        <table class="legal-table">
          <thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("\n            ")}
          </tbody>
        </table>
      </div>`;

const es = {
  title: "Política de Privacidad",
  lastUpdated: "Última actualización: 4 de diciembre de 2026",
  content: `
      <h3>1. Responsable del tratamiento</h3>
      <p>
        RUE HOMES REAL ESTATE S.L. (en adelante, «Rue Homes»), con NIF B09832320 y domicilio en Rambla Catalunya, 79, Entresuelo 2a, 08007 Barcelona, es la responsable del tratamiento de tus datos personales. Contacto: ${EMAIL} · ${PHONE}.
      </p>
      <p>
        <strong>Registro Mercantil:</strong> El titular de la presente página web se encuentra inscrito en el Registro Mercantil de Barcelona de conformidad con lo previsto en los artículos 18 del Código de Comercio y 6 del Reglamento del Registro Mercantil, al haber quedado INSCRITA la escritura notarial de cambio de denominación, ampliación de objeto, modificación de los artículos 1º y 2º de los estatutos sociales, en el TOMO/I.R.U.S. 1000381757155, FOLIO 1, HOJA B 576887, INSCRIPCION 4.
      </p>

      <h3>2. A qué se aplica esta política</h3>
      <p>Se aplica a los datos que tratamos a través de:</p>
      <ul>
        <li>La web www.ruehomes.com y sus formularios de contacto, venta y valoración.</li>
        <li>El teléfono, el correo electrónico y WhatsApp.</li>
        <li>Nuestra cuenta de Instagram: comentarios, mensajes directos, respuestas a historias y botones del asistente automático.</li>
        <li>El formulario de búsqueda de inmuebles (${FORM_URL}).</li>
      </ul>

      <h3>3. Datos que recogemos</h3>
      ${table(
        ["Origen", "Datos"],
        [
          ["Web, teléfono, correo y WhatsApp", "Nombre y apellidos, correo electrónico, teléfono, asunto, mensaje y datos del inmueble que quieras vender, alquilar o valorar"],
          ["Instagram", "Identificador y nombre de usuario, texto de tus comentarios, mensajes y respuestas a historias, botones que pulsas, publicación o historia desde la que escribes, idioma, fecha y los datos de contacto que nos escribas"],
          ["Formulario de búsqueda", "Nombre, teléfono, correo (opcional), compra o alquiler, poblaciones y zonas, habitaciones, presupuesto, situación de la hipoteca (compra), tramo de ingresos netos del núcleo familiar (alquiler), canal de aviso, idioma e inmueble por el que preguntaste"],
          ["Generados por nosotros", "Clasificación de la intención de tu mensaje, resumen de tu consulta, estado de la conversación, inmuebles que coinciden con tu búsqueda e historial de la relación"],
        ]
      )}
      <p>
        Si abres el formulario desde un enlace que te enviamos por Instagram, el enlace incluye tu identificador de Instagram. Así relacionamos tu búsqueda con la conversación y te enviamos el resultado por mensaje directo.
      </p>
      <p>
        Los datos marcados como obligatorios son necesarios para atenderte; sin ellos no podremos hacerlo. No nos envíes por mensaje documentos de identidad, datos bancarios, información de salud ni otros datos sensibles.
      </p>
      <p>
        Si nos facilitas datos de otras personas (por ejemplo, de tu núcleo familiar), debes haberles informado antes.
      </p>

      <h3>4. Asistente automático de Instagram e inteligencia artificial</h3>
      <p>
        La primera atención en Instagram la realiza un <strong>asistente automático con inteligencia artificial</strong>, no una persona. El asistente:
      </p>
      <ul>
        <li>Lee tus comentarios, mensajes y respuestas a historias y clasifica su intención y su idioma.</li>
        <li>Puede responder públicamente a tu comentario y enviarte un mensaje directo con información del inmueble.</li>
        <li>Puede extraer del mensaje tu nombre, teléfono, zona o referencia de interés y preparar un resumen para nuestro equipo.</li>
      </ul>
      <p>
        Para ello se envía el texto de tus mensajes a un proveedor de inteligencia artificial (OpenAI). No tomamos decisiones basadas únicamente en tratamientos automatizados que produzcan efectos jurídicos sobre ti o te afecten significativamente de modo similar. Puedes pedir en cualquier momento que te atienda una persona escribiendo a ${EMAIL} o llamando al ${PHONE}.
      </p>

      <h3>5. Uso de la API de Meta</h3>
      <p>
        Esta aplicación propiedad de RUE HOMES REAL ESTATE S.L. utiliza los datos de la API de Meta para gestionar comentarios y mensajes de la cuenta de Rue Homes con fines de atención al cliente.
      </p>
      <p>
        No vendemos los datos obtenidos a través de la API de Meta. Solo acceden a ellos los proveedores que nos prestan el servicio, descritos en el apartado 8, y los destinatarios que tú autorices. El uso que Meta hace de tus datos en Instagram se rige por su propia política de privacidad.
      </p>

      <h3>6. Finalidades y base legal</h3>
      ${table(
        ["Finalidad", "Base legal (RGPD)"],
        [
          ["Responder a tus consultas, comentarios y mensajes, enviarte la información que pides y organizar visitas", "Medidas precontractuales a petición tuya (art. 6.1.b)"],
          ["Clasificar y moderar comentarios e interacciones de nuestra cuenta", "Interés legítimo en gestionar la cuenta y atender con agilidad (art. 6.1.f)"],
          ["Prestar los servicios de intermediación: compra, venta, alquiler, valoración y asesoramiento", "Contrato o medidas precontractuales (art. 6.1.b)"],
          ["Guardar tu búsqueda y avisarte de inmuebles que encajen, por WhatsApp o correo", "Tu consentimiento (art. 6.1.a)"],
          ["Enviarte otras comunicaciones comerciales", "Tu consentimiento (art. 6.1.a RGPD y art. 21 de la Ley 34/2002)"],
          ["Comunicar tus datos a Vallès Finance para que te contacte sobre tu hipoteca", "Tu consentimiento específico y separado (art. 6.1.a)"],
          ["Cumplir obligaciones fiscales, contables, de consumo y de prevención del blanqueo de capitales", "Obligación legal (art. 6.1.c)"],
          ["Mantener la seguridad, mejorar nuestros servicios y defender reclamaciones", "Interés legítimo (art. 6.1.f)"],
        ]
      )}
      <p>
        Puedes retirar cualquier consentimiento en cualquier momento, sin que afecte a lo tratado antes.
      </p>

      <h3>7. Servicio de intermediación hipotecaria (Vallès Finance)</h3>
      <p>
        Solo si marcas la casilla correspondiente, comunicaremos a <strong>Vallès Finance Serveis Financers, SLU</strong> (NIF B66891235, Passeig de Manresa, 1, 2º, Sabadell; ${VALLES_EMAIL}), intermediario de crédito inmobiliario inscrito en el Banco de España, estos datos: nombre, teléfono, correo, poblaciones y zonas, presupuesto y situación de la hipoteca.
      </p>
      <p>
        La finalidad es que te contacte para estudiar tu financiación. Vallès Finance tratará tus datos como responsable independiente, conforme a su propia política de privacidad. La casilla es voluntaria: no marcarla no afecta a tu búsqueda ni a ningún servicio de Rue Homes. Para retirar el consentimiento, escribe a ${EMAIL} o a ${VALLES_EMAIL}.
      </p>

      <h3>8. Quién puede acceder a tus datos</h3>
      <p>
        Trabajamos con proveedores que tratan datos por nuestra cuenta, con el correspondiente contrato:
      </p>
      ${table(
        ["Proveedor", "Para qué"],
        [
          ["Ikigai Digitals", "Desarrollo y mantenimiento del asistente de Instagram, el formulario y las automatizaciones"],
          ["Hostinger", "Alojamiento de las automatizaciones y del formulario"],
          ["OpenAI", "Clasificación y comprensión de mensajes mediante inteligencia artificial"],
          ["Google", "Hojas de cálculo donde se registran consultas y búsquedas; tipografías web (recibe tu dirección IP)"],
          ["Vesta CRM", "Gestión de clientes e inmuebles"],
          ["Telegram", "Avisos internos a nuestro equipo cuando entra un contacto"],
          ["Proveedores de la web, correo y asesoría", "Mantenimiento de la web, comunicaciones y gestión administrativa"],
        ]
      )}
      <p>
        Además, Meta (Instagram y WhatsApp) interviene como plataforma por la que te comunicas, según sus propias condiciones. Comunicaremos datos a administraciones, juzgados, notarías, registros o entidades financieras cuando la ley lo exija o sea necesario para una operación que nos encargues. No vendemos tus datos.
      </p>

      <h3>9. Transferencias internacionales</h3>
      <p>
        Algunos proveedores (como OpenAI, Google, Meta o Telegram) pueden tratar datos fuera del Espacio Económico Europeo, incluido Estados Unidos. En esos casos la transferencia se basa en una decisión de adecuación (como el Marco de Privacidad de Datos UE-EE. UU., para entidades adheridas) o en cláusulas contractuales tipo aprobadas por la Comisión Europea. Puedes pedirnos información sobre estas garantías.
      </p>

      <h3>10. Cuánto tiempo conservamos tus datos</h3>
      ${table(
        ["Datos", "Plazo"],
        [
          ["Comentarios, mensajes y estado de la conversación que no acaban en una solicitud", "6 meses desde la última interacción"],
          ["Solicitudes de información y contactos sin contrato", "12 meses desde el último contacto"],
          ["Búsquedas con avisos activados", "Hasta que retires el consentimiento o 12 meses sin actividad"],
          ["Tramo de ingresos y situación de la hipoteca", "Mientras dure la búsqueda, con un máximo de 12 meses"],
          ["Clientes con contrato", "Durante la relación y, después, los plazos legales (con carácter general, 6 años en materia mercantil y 10 en prevención del blanqueo, cuando aplique)"],
          ["Prueba de tus consentimientos", "Mientras estén vigentes y hasta que prescriban las posibles responsabilidades"],
        ]
      )}
      <p>
        Cumplido el plazo, los datos se bloquean cuando la ley lo exige y después se eliminan. Los comentarios publicados en Instagram permanecen en la plataforma hasta que tú o nosotros los borremos.
      </p>

      <h3>11. Tus derechos</h3>
      <p>
        Tienes derecho a acceder, rectificar y suprimir tus datos, a limitar u oponerte a su tratamiento, a la portabilidad y a retirar tu consentimiento. Para ejercerlos, escribe a ${EMAIL} o por correo postal a la dirección del apartado 1, indicando el derecho que ejerces. Si es necesario para comprobar tu identidad, te pediremos información adicional. Responderemos en el plazo de un mes, ampliable en los casos que permite la ley.
      </p>
      <p>
        Si crees que no hemos atendido correctamente tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (${AEPD_URL}, C/ Jorge Juan, 6, 28001 Madrid).
      </p>

      <h3>12. Cómo pedir la eliminación de tus datos de Instagram</h3>
      <p>
        Envía un correo a ${EMAIL} con el asunto «Eliminar mis datos» e indica tu nombre de usuario de Instagram. Borraremos los datos asociados a ese usuario, salvo los que debamos conservar por obligación legal, y te confirmaremos la eliminación.
      </p>

      <h3>13. Menores</h3>
      <p>
        Nuestros servicios están dirigidos a mayores de edad. No recogemos conscientemente datos de menores. Si detectamos que un menor nos los ha facilitado, los eliminaremos.
      </p>

      <h3>14. Seguridad</h3>
      <p>
        Aplicamos medidas técnicas y organizativas adecuadas al riesgo para proteger tus datos frente a pérdida, acceso no autorizado o uso indebido.
      </p>

      <h3>15. Cookies y cambios en esta política</h3>
      <p>
        El uso de cookies y tecnologías similares se explica en nuestra <a href="#cookies" data-legal="Cookies">Política de Cookies</a>. Podemos actualizar esta Política de Privacidad; publicaremos la versión vigente en esta página con su fecha. Si el cambio afecta a un consentimiento que nos diste, te lo pediremos de nuevo.
      </p>
    `,
};

const ca = {
  title: "Política de Privacitat",
  lastUpdated: "Darrera actualització: 4 de desembre de 2026",
  content: `
      <h3>1. Responsable del tractament</h3>
      <p>
        RUE HOMES REAL ESTATE S.L. (d'ara endavant, «Rue Homes»), amb NIF B09832320 i domicili a la Rambla de Catalunya, 79, entresòl 2a, 08007 Barcelona, és la responsable del tractament de les teves dades personals. Contacte: ${EMAIL} · ${PHONE}.
      </p>
      <p>
        <strong>Registre Mercantil:</strong> El titular d'aquest lloc web està inscrit al Registre Mercantil de Barcelona de conformitat amb el que preveuen l'article 18 del Codi de Comerç i l'article 6 del Reglament del Registre Mercantil, en haver quedat INSCRITA l'escriptura notarial de canvi de denominació, ampliació d'objecte i modificació dels articles 1r i 2n dels estatuts socials, al TOM/I.R.U.S. 1000381757155, FOLI 1, FULL B 576887, INSCRIPCIÓ 4.
      </p>

      <h3>2. A què s'aplica aquesta política</h3>
      <p>S'aplica a les dades que tractem a través de:</p>
      <ul>
        <li>El web www.ruehomes.com i els seus formularis de contacte, venda i valoració.</li>
        <li>El telèfon, el correu electrònic i WhatsApp.</li>
        <li>El nostre compte d'Instagram: comentaris, missatges directes, respostes a històries i botons de l'assistent automàtic.</li>
        <li>El formulari de cerca d'immobles (${FORM_URL}).</li>
      </ul>

      <h3>3. Dades que recollim</h3>
      ${table(
        ["Origen", "Dades"],
        [
          ["Web, telèfon, correu i WhatsApp", "Nom i cognoms, correu electrònic, telèfon, assumpte, missatge i dades de l'immoble que vulguis vendre, llogar o valorar"],
          ["Instagram", "Identificador i nom d'usuari, text dels teus comentaris, missatges i respostes a històries, botons que prems, publicació o història des de la qual escrius, idioma, data i les dades de contacte que ens escriguis"],
          ["Formulari de cerca", "Nom, telèfon, correu (opcional), compra o lloguer, poblacions i zones, habitacions, pressupost, situació de la hipoteca (compra), tram d'ingressos nets del nucli familiar (lloguer), canal d'avís, idioma i immoble pel qual vas preguntar"],
          ["Generades per nosaltres", "Classificació de la intenció del teu missatge, resum de la teva consulta, estat de la conversa, immobles que coincideixen amb la teva cerca i historial de la relació"],
        ]
      )}
      <p>
        Si obres el formulari des d'un enllaç que t'enviem per Instagram, l'enllaç inclou el teu identificador d'Instagram. Així relacionem la teva cerca amb la conversa i t'enviem el resultat per missatge directe.
      </p>
      <p>
        Les dades marcades com a obligatòries són necessàries per atendre't; sense elles no ho podrem fer. No ens enviïs per missatge documents d'identitat, dades bancàries, informació de salut ni altres dades sensibles.
      </p>
      <p>
        Si ens facilites dades d'altres persones (per exemple, del teu nucli familiar), les has d'haver informat abans.
      </p>

      <h3>4. Assistent automàtic d'Instagram i intel·ligència artificial</h3>
      <p>
        La primera atenció a Instagram la fa un <strong>assistent automàtic amb intel·ligència artificial</strong>, no una persona. L'assistent:
      </p>
      <ul>
        <li>Llegeix els teus comentaris, missatges i respostes a històries i en classifica la intenció i l'idioma.</li>
        <li>Pot respondre públicament el teu comentari i enviar-te un missatge directe amb informació de l'immoble.</li>
        <li>Pot extreure del missatge el teu nom, telèfon, zona o referència d'interès i preparar un resum per al nostre equip.</li>
      </ul>
      <p>
        Per fer-ho, s'envia el text dels teus missatges a un proveïdor d'intel·ligència artificial (OpenAI). No prenem decisions basades únicament en tractaments automatitzats que produeixin efectes jurídics sobre tu o que t'afectin significativament de manera similar. Pots demanar en qualsevol moment que t'atengui una persona escrivint a ${EMAIL} o trucant al ${PHONE}.
      </p>

      <h3>5. Ús de l'API de Meta</h3>
      <p>
        Aquesta aplicació, propietat de RUE HOMES REAL ESTATE S.L., utilitza les dades de l'API de Meta per gestionar comentaris i missatges del compte de Rue Homes amb finalitats d'atenció al client.
      </p>
      <p>
        No venem les dades obtingudes a través de l'API de Meta. Només hi accedeixen els proveïdors que ens presten el servei, descrits a l'apartat 8, i els destinataris que tu autoritzis. L'ús que Meta fa de les teves dades a Instagram es regeix per la seva pròpia política de privacitat.
      </p>

      <h3>6. Finalitats i base legal</h3>
      ${table(
        ["Finalitat", "Base legal (RGPD)"],
        [
          ["Respondre les teves consultes, comentaris i missatges, enviar-te la informació que demanes i organitzar visites", "Mesures precontractuals a petició teva (art. 6.1.b)"],
          ["Classificar i moderar comentaris i interaccions del nostre compte", "Interès legítim a gestionar el compte i atendre amb agilitat (art. 6.1.f)"],
          ["Prestar els serveis d'intermediació: compra, venda, lloguer, valoració i assessorament", "Contracte o mesures precontractuals (art. 6.1.b)"],
          ["Desar la teva cerca i avisar-te d'immobles que hi encaixin, per WhatsApp o correu", "El teu consentiment (art. 6.1.a)"],
          ["Enviar-te altres comunicacions comercials", "El teu consentiment (art. 6.1.a RGPD i art. 21 de la Llei 34/2002)"],
          ["Comunicar les teves dades a Vallès Finance perquè et contacti sobre la teva hipoteca", "El teu consentiment específic i separat (art. 6.1.a)"],
          ["Complir obligacions fiscals, comptables, de consum i de prevenció del blanqueig de capitals", "Obligació legal (art. 6.1.c)"],
          ["Mantenir la seguretat, millorar els nostres serveis i defensar reclamacions", "Interès legítim (art. 6.1.f)"],
        ]
      )}
      <p>
        Pots retirar qualsevol consentiment en qualsevol moment, sense que afecti el que s'hagi tractat abans.
      </p>

      <h3>7. Servei d'intermediació hipotecària (Vallès Finance)</h3>
      <p>
        Només si marques la casella corresponent, comunicarem a <strong>Vallès Finance Serveis Financers, SLU</strong> (NIF B66891235, Passeig de Manresa, 1, 2n, Sabadell; ${VALLES_EMAIL}), intermediari de crèdit immobiliari inscrit al Banc d'Espanya, aquestes dades: nom, telèfon, correu, poblacions i zones, pressupost i situació de la hipoteca.
      </p>
      <p>
        La finalitat és que et contacti per estudiar el teu finançament. Vallès Finance tractarà les teves dades com a responsable independent, d'acord amb la seva pròpia política de privacitat. La casella és voluntària: no marcar-la no afecta la teva cerca ni cap servei de Rue Homes. Per retirar el consentiment, escriu a ${EMAIL} o a ${VALLES_EMAIL}.
      </p>

      <h3>8. Qui pot accedir a les teves dades</h3>
      <p>
        Treballem amb proveïdors que tracten dades per compte nostre, amb el contracte corresponent:
      </p>
      ${table(
        ["Proveïdor", "Per a què"],
        [
          ["Ikigai Digitals", "Desenvolupament i manteniment de l'assistent d'Instagram, el formulari i les automatitzacions"],
          ["Hostinger", "Allotjament de les automatitzacions i del formulari"],
          ["OpenAI", "Classificació i comprensió de missatges mitjançant intel·ligència artificial"],
          ["Google", "Fulls de càlcul on es registren consultes i cerques; tipografies web (rep la teva adreça IP)"],
          ["Vesta CRM", "Gestió de clients i immobles"],
          ["Telegram", "Avisos interns al nostre equip quan entra un contacte"],
          ["Proveïdors del web, correu i assessoria", "Manteniment del web, comunicacions i gestió administrativa"],
        ]
      )}
      <p>
        A més, Meta (Instagram i WhatsApp) intervé com a plataforma per la qual et comuniques, segons les seves pròpies condicions. Comunicarem dades a administracions, jutjats, notaries, registres o entitats financeres quan la llei ho exigeixi o sigui necessari per a una operació que ens encarreguis. No venem les teves dades.
      </p>

      <h3>9. Transferències internacionals</h3>
      <p>
        Alguns proveïdors (com OpenAI, Google, Meta o Telegram) poden tractar dades fora de l'Espai Econòmic Europeu, inclosos els Estats Units. En aquests casos, la transferència es basa en una decisió d'adequació (com el Marc de Privacitat de Dades UE-EUA, per a entitats adherides) o en clàusules contractuals tipus aprovades per la Comissió Europea. Ens pots demanar informació sobre aquestes garanties.
      </p>

      <h3>10. Quant de temps conservem les teves dades</h3>
      ${table(
        ["Dades", "Termini"],
        [
          ["Comentaris, missatges i estat de la conversa que no acaben en una sol·licitud", "6 mesos des de la darrera interacció"],
          ["Sol·licituds d'informació i contactes sense contracte", "12 mesos des del darrer contacte"],
          ["Cerques amb avisos activats", "Fins que retiris el consentiment o 12 mesos sense activitat"],
          ["Tram d'ingressos i situació de la hipoteca", "Mentre duri la cerca, amb un màxim de 12 mesos"],
          ["Clients amb contracte", "Durant la relació i, després, els terminis legals (amb caràcter general, 6 anys en matèria mercantil i 10 en prevenció del blanqueig, quan escaigui)"],
          ["Prova dels teus consentiments", "Mentre siguin vigents i fins que prescriguin les possibles responsabilitats"],
        ]
      )}
      <p>
        Un cop complert el termini, les dades es bloquegen quan la llei ho exigeix i després s'eliminen. Els comentaris publicats a Instagram romanen a la plataforma fins que tu o nosaltres els esborrem.
      </p>

      <h3>11. Els teus drets</h3>
      <p>
        Tens dret a accedir a les teves dades, rectificar-les i suprimir-les, a limitar-ne el tractament o oposar-t'hi, a la portabilitat i a retirar el teu consentiment. Per exercir-los, escriu a ${EMAIL} o per correu postal a l'adreça de l'apartat 1, indicant el dret que exerceixes. Si cal per comprovar la teva identitat, et demanarem informació addicional. Respondrem en el termini d'un mes, ampliable en els casos que permet la llei.
      </p>
      <p>
        Si creus que no hem atès correctament els teus drets, pots presentar una reclamació davant l'Agència Espanyola de Protecció de Dades (${AEPD_URL}, C/ Jorge Juan, 6, 28001 Madrid).
      </p>

      <h3>12. Com demanar l'eliminació de les teves dades d'Instagram</h3>
      <p>
        Envia un correu a ${EMAIL} amb l'assumpte «Eliminar les meves dades» i indica el teu nom d'usuari d'Instagram. Esborrarem les dades associades a aquest usuari, excepte les que hàgim de conservar per obligació legal, i et confirmarem l'eliminació.
      </p>

      <h3>13. Menors</h3>
      <p>
        Els nostres serveis estan adreçats a persones majors d'edat. No recollim conscientment dades de menors. Si detectem que un menor ens les ha facilitat, les eliminarem.
      </p>

      <h3>14. Seguretat</h3>
      <p>
        Apliquem mesures tècniques i organitzatives adequades al risc per protegir les teves dades contra la pèrdua, l'accés no autoritzat o l'ús indegut.
      </p>

      <h3>15. Galetes i canvis en aquesta política</h3>
      <p>
        L'ús de galetes i tecnologies similars s'explica a la nostra <a href="#cookies" data-legal="Cookies">Política de Galetes</a>. Podem actualitzar aquesta Política de Privacitat; publicarem la versió vigent en aquesta pàgina amb la seva data. Si el canvi afecta un consentiment que ens vas donar, te'l tornarem a demanar.
      </p>
    `,
};

const privacyPolicy = { es, ca };

export default privacyPolicy;
