export async function exportPdf(): Promise<void> {
  await document.fonts.ready;
  window.print();
}
