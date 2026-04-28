import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./certificate.css";

// ✅ Date format (Excel + normal dono handle karega)
const formatDate = (value) => {
  if (!value) return "";

  // Excel number case
  if (!isNaN(value)) {
    const excelEpoch = new Date(1899, 11, 30);
    const date = new Date(
      excelEpoch.getTime() + value * 24 * 60 * 60 * 1000
    );

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  // String date case (like 1/1/2024)
  const d = new Date(value);

  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

function CertificateCard({ data }) {

  const downloadPDF = () => {
  const input = document.getElementById("certificate");

  html2canvas(input, {
    scale: 2, // 🔥 high quality fix
    useCORS: true
  }).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

    heightLeft -= pdfHeight;

    // 🔥 if content overflow
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`${data.studentName}_certificate.pdf`);
  });

  };

  return (
    <div>

      {/* CERTIFICATE UI */}
      <div id="certificate" className="certificate">

        <h1 className="organization">{data.organization}</h1>

        <h2 className="title">
          Certificate of {data.certificateType}
        </h2>

        <p className="text">This is to certify that</p>

        <h2 className="name">{data.studentName}</h2>

        <p className="text">has successfully participated in</p>

        <h3 className="event">{data.eventName}</h3>

        <p className="text">
          organized by <b>{data.organization}</b>
        </p>

        <p className="text">
          Field / Domain: <b>{data.domain}</b>
        </p>

        <p className="text">
          Duration: {formatDate(data.startDate)} to {formatDate(data.endDate)}
        </p>

        <p className="issue">
          Issued on: {formatDate(data.issueDate)}
        </p>

        <p className="id">
          Certificate ID: {data.certificateId}
        </p>

        {/* ✅ SIGNATURES (Excel se directly) */}
        <div className="footer">

          <div className="sign-box">
            <h3 className="signature-text">
              {data.signatory1Name}
            </h3>
            <p>Authorized Signatory</p>
          </div>

          <div className="sign-box">
            <h3 className="signature-text">
              {data.signatory2Name}
            </h3>
            <p>Authorized Signatory</p>
          </div>

        </div>

      </div>

      {/* DOWNLOAD BUTTON */}
      <div className="button-container"></div>
      <button className="download-btn " onClick={downloadPDF}>
        Download Certificate
      </button>

    </div>
  );
}

export default CertificateCard;