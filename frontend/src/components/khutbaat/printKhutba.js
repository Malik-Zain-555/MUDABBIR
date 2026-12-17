// "PDF" is the browser's print dialog on the reading view (see @media print in
// khutbaat.css). The browser uses document.title as the suggested file name.
export function printKhutba(title) {
  const previous = document.title;
  document.title = title;
  window.addEventListener("afterprint", () => (document.title = previous), { once: true });
  window.print();
}
