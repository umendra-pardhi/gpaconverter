// import React, { useRef } from 'react';
// import { jsPDF } from 'jspdf';

// const HtmlToPdfComponent = () => {
//   const contentRef = useRef();

//   const handleDownloadPdf = () => {
//     // Explicitly set the A4 size
//     const doc = new jsPDF('p', 'mm', 'a4');

//     // Add content from the referenced HTML element
//     doc.setFontSize(12);
//     doc.html(contentRef.current, {
//       margin: [0, 0],
//       x: 20,
//       y: 40,
//       callback: function (doc) {
//         // Add header and footer manually to ensure they are part of the PDF
//         doc.setFontSize(14);
//         doc.text("My Custom Header", 20, 20); // Add header content

//         const pageCount = doc.internal.getNumberOfPages();
//         doc.setFontSize(10);
//         doc.text(`Footer - Page ${pageCount}`, 20, doc.internal.pageSize.height - 10); // Add footer content

//         // Save the PDF
//         doc.save('download_with_header_footer.pdf');
//       },
//       html2canvas: {
//         scale: 0.3, // Increase scale for better resolution
//       }
      
//     });
//   };

//   return (
//     <div>
//       <div ref={contentRef} style={{ padding: '20px', border: '1px solid #ccc' }}>
//         {/* Hidden HTML Header */}
//         <header >
//           <h1>My Custom PDF Header</h1>
//           <p>This header won't be visible to the user but will be in the PDF</p>
//         </header>

//         {/* Main Content */}
//         <main>
//           <h2>Hello, World!</h2>
//           <p>This is the content that will be converted to a PDF.</p>
//           <p>The text in this PDF will be selectable!</p>
//         </main>

//         {/* Hidden HTML Footer */}
//         <footer >
//           <p>This footer won't be visible to the user but will be in the PDF</p>
//         </footer>
//       </div>

//       <button onClick={handleDownloadPdf}>Download PDF with Header and Footer</button>
//     </div>
//   );
// };

// export default HtmlToPdfComponent;
