
    // Escapar caracteres especiales para vCard
    function esc(texto) {
      return (texto || "")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
    }

    // Convertir fecha YYYY-MM-DD → YYYYMMDD
    function formatearFecha(fecha) {
      if (!fecha) return "";
      return fecha.replace(/-/g, "");
    }

    function generarVcard(datos) {

      let vcard = `
BEGIN:VCARD
VERSION:3.0
N:${esc(datos.apellido)};${esc(datos.nombre)};;;
FN:${esc(datos.nombre + " " + datos.apellido)}
ORG:${esc(datos.empresa)}
TITLE:${esc(datos.cargo)}
TEL;TYPE=CELL:${esc(datos.telefono)}
EMAIL;TYPE=INTERNET:${esc(datos.email)}
ADR;TYPE=HOME:;;${esc(datos.direccion)};;;;
URL:${esc(datos.sitioWeb)}
NOTE:${esc(datos.nota)}
`;

      if (datos.cumple)
        vcard += `BDAY:${formatearFecha(datos.cumple)}\n`;

      if (datos.aniversario)
        vcard += `ANNIVERSARY:${formatearFecha(datos.aniversario)}\n`;

      if (datos.relacion)
        vcard += `X-RELATION:${esc(datos.relacion)}\n`;

      if (datos.grupos)
        vcard += `CATEGORIES:${esc(datos.grupos)}\n`;

      if (datos.tono)
        vcard += `X-RINGTONE:${esc(datos.tono)}\n`;

      vcard += "END:VCARD";

      return vcard.trim();
    }

    document.getElementById("contactForm").addEventListener("submit", function (e) {
      e.preventDefault();

      const datos = {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        telefono: document.getElementById("telefono").value,
        email: document.getElementById("email").value,
        direccion: document.getElementById("direccion").value,

        empresa: document.getElementById("empresa").value,
        cargo: document.getElementById("cargo").value,
        sitioWeb: document.getElementById("sitioWeb").value,

        cumple: document.getElementById("cumple").value,
        aniversario: document.getElementById("aniversario").value,

        relacion: document.getElementById("relacion").value,
        grupos: document.getElementById("grupos").value,
        tono: document.getElementById("tono").value,

        nota: document.getElementById("nota").value
      };

      const vcard = generarVcard(datos);

      // Limpiar QR anterior
      document.getElementById("qrcode").innerHTML = "";

      // Crear nuevo QR
      new QRCode(document.getElementById("qrcode"), {
        text: vcard,
        width: 270,
        height: 270,
        colorDark: "#000",
        colorLight: "#fff",
        correctLevel: QRCode.CorrectLevel.H
      });
    });
