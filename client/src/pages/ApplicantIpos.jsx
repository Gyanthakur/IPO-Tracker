
// // import { useNavigate, useSearchParams } from "react-router-dom";

// // import { useIpoList } from "../hooks/useIpoData";
// // import { inr } from "../utils/pnl";
// // import Loading from "../components/Loading";

// // export default function ApplicantIpos() {
// //   const navigate = useNavigate();
// //   const [searchParams] = useSearchParams();

// //   const applicant = searchParams.get("applicant") || "";

// //   const {
// //     ipos,
// //     loading,
// //     error,
// //   } = useIpoList({ applicant });

// //   const getPnl = (ipo) => {
// //     if (ipo.status !== "allotted" || ipo.listingPrice == null) {
// //       return null;
// //     }

// //     return (
// //       (ipo.listingPrice - ipo.issuePrice) *
// //       ipo.lotSize *
// //       ipo.lots
// //     );
// //   };

// //   const formatDate = (date) => {
// //     if (!date) return "-";

// //     return new Date(date).toLocaleDateString("en-IN");
// //   };

// //   return (
// //     <div className="space-y-5">
// //       <div className="flex flex-wrap items-center justify-between gap-3">
// //         <div>
// //           <button
// //             onClick={() => navigate(-1)}
// //             className="mb-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
// //           >
// //             ← Back to Dashboard
// //           </button>

// //           <h2 className="text-xl font-bold sm:text-2xl">
// //             {applicant || "Applicant"} - All IPOs
// //           </h2>

// //           <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
// //             All IPO applications for this applicant
// //           </p>
// //         </div>

// //         {!loading && (
// //           <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold dark:bg-slate-800">
// //             Total IPOs: {ipos.length}
// //           </span>
// //         )}
// //       </div>

// //       {error && (
// //         <p className="text-sm text-red-500">{error}</p>
// //       )}

// //       {loading ? (
// //         <Loading />
// //       ) : ipos.length === 0 ? (
// //         <div className="card p-6 text-center">
// //           <p className="font-medium">No IPOs found</p>
// //           <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
// //             No IPO applications found for {applicant}.
// //           </p>
// //         </div>
// //       ) : (
// //         <div className="card overflow-x-auto p-0">
// //           <table className="w-full min-w-[850px] text-left text-sm">
// //             <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
// //               <tr>
// //                 <th className="px-4 py-3">IPO Name</th>
// //                 <th className="px-4 py-3">Applicant</th>
// //                 <th className="px-4 py-3">Type</th>
// //                 <th className="px-4 py-3">Status</th>
// //                 <th className="px-4 py-3">Issue Price</th>
// //                 <th className="px-4 py-3">Listing Price</th>
// //                 <th className="px-4 py-3">Net P/L</th>
// //                 <th className="px-4 py-3">Open Date</th>
// //               </tr>
// //             </thead>

// //             <tbody>
// //               {ipos.map((ipo) => {
// //                 const pnl = getPnl(ipo);

// //                 return (
// //                   <tr
// //                     key={ipo._id}
// //                     className="border-t border-slate-200 dark:border-slate-800"
// //                   >
// //                     <td className="px-4 py-3 font-medium">
// //                       {ipo.name}
// //                     </td>

// //                     <td className="px-4 py-3">
// //                       {ipo.applicant}
// //                     </td>

// //                     <td className="px-4 py-3">
// //                       {ipo.type}
// //                     </td>

// //                     <td className="px-4 py-3">
// //                       <span className="capitalize">
// //                         {ipo.status?.replace("_", " ")}
// //                       </span>
// //                     </td>

// //                     <td className="px-4 py-3">
// //                       {inr(ipo.issuePrice || 0)}
// //                     </td>

// //                     <td className="px-4 py-3">
// //                       {ipo.listingPrice == null
// //                         ? "-"
// //                         : inr(ipo.listingPrice)}
// //                     </td>

// //                     <td
// //                       className={`px-4 py-3 font-semibold ${
// //                         pnl === null
// //                           ? "text-slate-500"
// //                           : pnl >= 0
// //                             ? "text-emerald-600 dark:text-emerald-400"
// //                             : "text-red-600 dark:text-red-400"
// //                       }`}
// //                     >
// //                       {pnl === null
// //                         ? "-"
// //                         : `${pnl >= 0 ? "+" : "-"}${inr(Math.abs(pnl))}`}
// //                     </td>

// //                     <td className="px-4 py-3">
// //                       {formatDate(ipo.openDate)}
// //                     </td>
// //                   </tr>
// //                 );
// //               })}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }



// import { useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";
// import * as XLSX from "xlsx";

// import { useIpoList } from "../hooks/useIpoData";
// import { inr } from "../utils/pnl";
// import Loading from "../components/Loading";

// export default function ApplicantIpos() {
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();
//   const [showExport, setShowExport] = useState(false);

//   const applicant = searchParams.get("applicant") || "";

//   const { ipos, loading, error } = useIpoList({ applicant });

//   const getPnl = (ipo) => {
//     if (ipo.status !== "allotted" || ipo.listingPrice == null) {
//       return null;
//     }

//     return (
//       (ipo.listingPrice - ipo.issuePrice) *
//       ipo.lotSize *
//       ipo.lots
//     );
//   };

//   const getPnlPercentage = (ipo) => {
//     if (
//       ipo.status !== "allotted" ||
//       ipo.listingPrice == null ||
//       !ipo.issuePrice
//     ) {
//       return null;
//     }

//     return (
//       ((ipo.listingPrice - ipo.issuePrice) / ipo.issuePrice) * 100
//     );
//   };

//   const formatDate = (date) => {
//     if (!date) return "-";
//     return new Date(date).toLocaleDateString("en-IN");
//   };

//   // Convert all IPO fields into export-friendly values
//   const getExportData = () => {
//     return ipos.map((ipo) => {
//       const record = {};

//       Object.entries(ipo).forEach(([key, value]) => {
//         record[key] =
//           value == null
//             ? ""
//             : typeof value === "object"
//               ? JSON.stringify(value)
//               : value;
//       });

//       return record;
//     });
//   };

//   // Export Excel file
//   const exportExcel = () => {
//     if (!ipos.length) return;

//     const data = getExportData();
//     const worksheet = XLSX.utils.json_to_sheet(data);
//     const workbook = XLSX.utils.book_new();

//     XLSX.utils.book_append_sheet(workbook, worksheet, "Applicant IPOs");

//     XLSX.writeFile(
//       workbook,
//       `${applicant.replace(/[^a-z0-9]/gi, "_")}_IPOs.xlsx`
//     );

//     setShowExport(false);
//   };

//   // Export PDF using the browser print dialog
//   const exportPDF = () => {
//     if (!ipos.length) return;

//     const data = getExportData();
//     const headers = Object.keys(data[0]);

//     const escapeHTML = (value) =>
//       String(value ?? "").replace(/[&<>"']/g, (char) => ({
//         "&": "&amp;",
//         "<": "&lt;",
//         ">": "&gt;",
//         '"': "&quot;",
//         "'": "&#39;",
//       })[char]);

//     const tableHeaders = headers
//       .map((header) => `<th>${escapeHTML(header)}</th>`)
//       .join("");

//     const tableRows = data
//       .map(
//         (record) => `
//           <tr>
//             ${headers
//               .map((header) => `<td>${escapeHTML(record[header])}</td>`)
//               .join("")}
//           </tr>
//         `
//       )
//       .join("");

//     const printWindow = window.open("", "_blank");

//     if (!printWindow) {
//       alert("Please allow pop-ups to export the PDF.");
//       return;
//     }

//     printWindow.document.write(`
//       <!DOCTYPE html>
//       <html>
//         <head>
//           <title>${escapeHTML(applicant)} - IPO Report</title>
//           <style>
//             body {
//               font-family: Arial, sans-serif;
//               padding: 20px;
//               color: #222;
//             }
//             h2 { margin-bottom: 5px; }
//             p { color: #666; margin-bottom: 20px; }
//             table {
//               width: 100%;
//               border-collapse: collapse;
//               font-size: 10px;
//             }
//             th, td {
//               border: 1px solid #ddd;
//               padding: 7px;
//               text-align: left;
//               word-break: break-word;
//             }
//             th {
//               background: #eee;
//             }
//             @page {
//               size: landscape;
//               margin: 10mm;
//             }
//           </style>
//         </head>
//         <body>
//           <h2>${escapeHTML(applicant)} - IPO Report</h2>
//           <p>Total IPOs: ${ipos.length}</p>
//           <table>
//             <thead><tr>${tableHeaders}</tr></thead>
//             <tbody>${tableRows}</tbody>
//           </table>
//           <script>
//             window.onload = function() {
//               window.print();
//             };
//           <\/script>
//         </body>
//       </html>
//     `);

//     printWindow.document.close();
//     setShowExport(false);
//   };

//   return (
//     <div className="space-y-5">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <button
//             onClick={() => navigate(-1)}
//             className="mb-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
//           >
//             ← Back to Dashboard
//           </button>

//           <h2 className="text-xl font-bold sm:text-2xl">
//             {applicant || "Applicant"} - All IPOs
//           </h2>

//           <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//             All IPO applications for this applicant
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           {!loading && (
//             <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold dark:bg-slate-800">
//               Total IPOs: {ipos.length}
//             </span>
//           )}

//           <div className="relative">
//             <button
//               type="button"
//               onClick={() => setShowExport((prev) => !prev)}
//               disabled={loading || ipos.length === 0}
//               className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               <svg
//                 className="h-4 w-4"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M12 16V4m0 0L8 8m4-4 4 4M4 16v4h16v-4"
//                 />
//               </svg>
//               Export
//               <span className="text-xs">▼</span>
//             </button>

//             {showExport && (
//               <div className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
//                 <button
//                   type="button"
//                   onClick={exportPDF}
//                   className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   <span className="text-red-500">📄</span>
//                   Export as PDF
//                 </button>

//                 <button
//                   type="button"
//                   onClick={exportExcel}
//                   className="flex w-full items-center gap-3 border-t border-slate-200 px-4 py-3 text-left text-sm transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
//                 >
//                   <span className="text-emerald-600">📊</span>
//                   Export as Excel
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {error && (
//         <p className="text-sm text-red-500">{error}</p>
//       )}

//       {loading ? (
//         <Loading />
//       ) : ipos.length === 0 ? (
//         <div className="card p-6 text-center">
//           <p className="font-medium">No IPOs found</p>
//           <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
//             No IPO applications found for {applicant}.
//           </p>
//         </div>
//       ) : (
//         <div className="card overflow-x-auto p-0">
//           <table className="w-full min-w-[950px] text-left text-sm">
//             <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
//               <tr>
//                 <th className="px-4 py-3">IPO Name</th>
//                 <th className="px-4 py-3">Applicant</th>
//                 <th className="px-4 py-3">Status</th>
//                 <th className="px-4 py-3">Issue Price</th>
//                 <th className="px-4 py-3">Listing Price</th>
//                 <th className="px-4 py-3">Net P/L</th>
//                 <th className="px-4 py-3">P/L %</th>
//                 <th className="px-4 py-3">Open Date</th>
//               </tr>
//             </thead>

//             <tbody>
//               {ipos.map((ipo) => {
//                 const pnl = getPnl(ipo);
//                 const pnlPercentage = getPnlPercentage(ipo);

//                 return (
//                   <tr
//                     key={ipo._id}
//                     className="border-t border-slate-200 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
//                   >
//                     <td className="px-4 py-3 font-medium">
//                       {ipo.name}
//                     </td>

//                     <td className="px-4 py-3">
//                       {ipo.applicant}
//                     </td>

//                     <td className="px-4 py-3">
//                       <span className="capitalize">
//                         {ipo.status?.replace("_", " ")}
//                       </span>
//                     </td>

//                     <td className="px-4 py-3">
//                       {inr(ipo.issuePrice || 0)}
//                     </td>

//                     <td className="px-4 py-3">
//                       {ipo.listingPrice == null
//                         ? "-"
//                         : inr(ipo.listingPrice)}
//                     </td>

//                     <td
//                       className={`px-4 py-3 font-semibold ${
//                         pnl === null
//                           ? "text-slate-500"
//                           : pnl > 0
//                             ? "text-emerald-600 dark:text-emerald-400"
//                             : pnl < 0
//                               ? "text-red-600 dark:text-red-400"
//                               : "text-slate-500"
//                       }`}
//                     >
//                       {pnl === null
//                         ? "-"
//                         : `${pnl > 0 ? "+" : pnl < 0 ? "-" : ""}${inr(Math.abs(pnl))}`}
//                     </td>

//                     <td
//                       className={`px-4 py-3 font-semibold ${
//                         pnlPercentage === null
//                           ? "text-slate-500"
//                           : pnlPercentage > 0
//                             ? "text-emerald-600 dark:text-emerald-400"
//                             : pnlPercentage < 0
//                               ? "text-red-600 dark:text-red-400"
//                               : "text-slate-500"
//                       }`}
//                     >
//                       {pnlPercentage === null
//                         ? "-"
//                         : `${pnlPercentage > 0 ? "+" : ""}${pnlPercentage.toFixed(2)}%`}
//                     </td>

//                     <td className="px-4 py-3">
//                       {formatDate(ipo.openDate)}
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// }




import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import * as XLSX from "xlsx-js-style";

import { useIpoList } from "../hooks/useIpoData";
import { inr } from "../utils/pnl";
import Loading from "../components/Loading";

export default function ApplicantIpos() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showExport, setShowExport] = useState(false);

  const applicant = searchParams.get("applicant") || "";

  const { ipos, loading, error } = useIpoList({ applicant });

  const getPnl = (ipo) => {
    if (ipo.status !== "allotted" || ipo.listingPrice == null) {
      return null;
    }

    return (
      (ipo.listingPrice - ipo.issuePrice) *
      ipo.lotSize *
      ipo.lots
    );
  };

  const getPnlPercentage = (ipo) => {
    if (
      ipo.status !== "allotted" ||
      ipo.listingPrice == null ||
      !ipo.issuePrice
    ) {
      return null;
    }

    return (
      ((ipo.listingPrice - ipo.issuePrice) / ipo.issuePrice) * 100
    );
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN");
  };

  const getPnlColor = (pnl) => {
    if (pnl > 0) return "008000";
    if (pnl < 0) return "FF0000";
    return "808080";
  };

  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);

  // Include all IPO fields + calculated P/L fields
  const getExportData = () => {
    return ipos.map((ipo) => {
      const record = {};

      Object.entries(ipo).forEach(([key, value]) => {
        record[key] =
          value == null
            ? ""
            : typeof value === "object"
              ? JSON.stringify(value)
              : value;
      });

      const pnl = getPnl(ipo);
      const pnlPercentage = getPnlPercentage(ipo);

      record["Net P/L"] = pnl;
      record["P/L %"] = pnlPercentage;

      return record;
    });
  };

  // Excel export with red/green P/L styling
  const exportExcel = () => {
    if (!ipos.length) return;

    const data = getExportData();
    const headers = Object.keys(data[0]);

    const worksheet = XLSX.utils.json_to_sheet(data, {
      header: headers,
    });

    const workbook = XLSX.utils.book_new();

    // Style header cells
    headers.forEach((header, index) => {
      const cellAddress = XLSX.utils.encode_cell({
        r: 0,
        c: index,
      });

      if (worksheet[cellAddress]) {
        worksheet[cellAddress].s = {
          font: {
            bold: true,
            color: { rgb: "FFFFFF" },
          },
          fill: {
            fgColor: { rgb: "2563EB" },
          },
          alignment: {
            horizontal: "center",
          },
        };
      }
    });

    const pnlColumn = headers.indexOf("Net P/L");
    const percentageColumn = headers.indexOf("P/L %");

    data.forEach((record, rowIndex) => {
      const color = getPnlColor(record["Net P/L"]);

      [pnlColumn, percentageColumn].forEach((columnIndex) => {
        if (columnIndex === -1) return;

        const cellAddress = XLSX.utils.encode_cell({
          r: rowIndex + 1,
          c: columnIndex,
        });

        const cell = worksheet[cellAddress];

        if (cell && cell.v !== null && cell.v !== "") {
          cell.s = {
            font: {
              bold: true,
              color: { rgb: color },
            },
            numFmt:
              columnIndex === pnlColumn
                ? '₹#,##0.00;[Red]-₹#,##0.00'
                : '0.00"%"',
          };
        }
      });
    });

    // Set column widths
    worksheet["!cols"] = headers.map((header) => ({
      wch: Math.max(header.length + 4, 15),
    }));

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Applicant IPOs"
    );

    XLSX.writeFile(
      workbook,
      `${applicant.replace(/[^a-z0-9]/gi, "_")}_IPOs.xlsx`
    );

    setShowExport(false);
  };

  // PDF export using browser print window (as before)
  const exportPDF = () => {
    if (!ipos.length) return;

    const data = getExportData();
    const headers = Object.keys(data[0]);

    const tableHeaders = headers
      .map((header) => `<th>${escapeHTML(header)}</th>`)
      .join("");

    const tableRows = data
      .map((record) => {
        const color = `#${getPnlColor(record["Net P/L"])}`;

        return `
          <tr>
            ${headers
              .map((header) => {
                let value = record[header];

                if (header === "Net P/L") {
                  value =
                    value == null
                      ? "-"
                      : `${value > 0 ? "+" : value < 0 ? "-" : ""}${inr(Math.abs(value))}`;
                }

                if (header === "P/L %") {
                  value =
                    value == null
                      ? "-"
                      : `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
                }

                const style =
                  header === "Net P/L" || header === "P/L %"
                    ? `color: ${color}; font-weight: bold;`
                    : "";

                return `
                  <td style="${style}">
                    ${escapeHTML(value)}
                  </td>
                `;
              })
              .join("")}
          </tr>
        `;
      })
      .join("");

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to export the PDF.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${escapeHTML(applicant)} - IPO Report</title>

          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              color: #222;
            }

            h2 {
              margin-bottom: 5px;
            }

            p {
              color: #666;
              margin-bottom: 20px;
            }

            table {
              width: 100%;
              border-collapse: collapse;
              font-size: 10px;
            }

            th, td {
              border: 1px solid #ddd;
              padding: 7px;
              text-align: left;
              word-break: break-word;
            }

            th {
              background: #eee !important;
              color: #222 !important;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            @page {
              size: landscape;
              margin: 10mm;
            }

            @media print {
              body {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
            }
          </style>
        </head>

        <body>
          <h2>${escapeHTML(applicant)} - IPO Report</h2>

          <p>Total IPOs: ${ipos.length}</p>

          <table>
            <thead>
              <tr>${tableHeaders}</tr>
            </thead>

            <tbody>
              ${tableRows}
            </tbody>
          </table>

          <script>
            window.onload = function() {
              window.print();
            };
          <\/script>
        </body>
      </html>
    `);

    printWindow.document.close();
    setShowExport(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="mb-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
          >
            ← Back to Dashboard
          </button>

          <h2 className="text-xl font-bold sm:text-2xl">
            {applicant || "Applicant"} - All IPOs
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            All IPO applications for this applicant
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!loading && (
            <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold dark:bg-slate-800">
              Total IPOs: {ipos.length}
            </span>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExport((prev) => !prev)}
              disabled={loading || ipos.length === 0}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 16V4m0 0L8 8m4-4 4 4M4 16v4h16v-4"
                />
              </svg>

              Export
              <span className="text-xs">▼</span>
            </button>

            {showExport && (
              <div className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={exportPDF}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <span className="text-red-500">📄</span>
                  Export as PDF
                </button>

                <button
                  type="button"
                  onClick={exportExcel}
                  className="flex w-full items-center gap-3 border-t border-slate-200 px-4 py-3 text-left text-sm transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  <span className="text-emerald-600">📊</span>
                  Export as Excel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {loading ? (
        <Loading />
      ) : ipos.length === 0 ? (
        <div className="card p-6 text-center">
          <p className="font-medium">No IPOs found</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            No IPO applications found for {applicant}.
          </p>
        </div>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">IPO Name</th>
                <th className="px-4 py-3">Applicant</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Issue Price</th>
                <th className="px-4 py-3">Listing Price</th>
                <th className="px-4 py-3">Net P/L</th>
                <th className="px-4 py-3">P/L %</th>
                <th className="px-4 py-3">Open Date</th>
              </tr>
            </thead>

            <tbody>
              {ipos.map((ipo) => {
                const pnl = getPnl(ipo);
                const pnlPercentage = getPnlPercentage(ipo);

                return (
                  <tr
                    key={ipo._id}
                    className="border-t border-slate-200 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-4 py-3 font-medium">
                      {ipo.name}
                    </td>

                    <td className="px-4 py-3">
                      {ipo.applicant}
                    </td>

                    <td className="px-4 py-3">
                      <span className="capitalize">
                        {ipo.status?.replace("_", " ")}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      {inr(ipo.issuePrice || 0)}
                    </td>

                    <td className="px-4 py-3">
                      {ipo.listingPrice == null
                        ? "-"
                        : inr(ipo.listingPrice)}
                    </td>

                    <td
                      className={`px-4 py-3 font-semibold ${
                        pnl === null
                          ? "text-slate-500"
                          : pnl > 0
                            ? "text-emerald-600 dark:text-emerald-400"
                            : pnl < 0
                              ? "text-red-600 dark:text-red-400"
                              : "text-slate-500"
                      }`}
                    >
                      {pnl === null
                        ? "-"
                        : `${pnl > 0 ? "+" : pnl < 0 ? "-" : ""}${inr(Math.abs(pnl))}`}
                    </td>

                    <td
                      className={`px-4 py-3 font-semibold ${
                        pnlPercentage === null
                          ? "text-slate-500"
                          : pnlPercentage > 0
                            ? "text-emerald-600 dark:text-emerald-400"
                            : pnlPercentage < 0
                              ? "text-red-600 dark:text-red-400"
                              : "text-slate-500"
                      }`}
                    >
                      {pnlPercentage === null
                        ? "-"
                        : `${pnlPercentage > 0 ? "+" : ""}${pnlPercentage.toFixed(2)}%`}
                    </td>

                    <td className="px-4 py-3">
                      {formatDate(ipo.openDate)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
