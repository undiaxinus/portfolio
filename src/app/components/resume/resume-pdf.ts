import { jsPDF } from 'jspdf';
import { pdfBold, pdfRegular } from './resume-pdf-fonts';
import { achievements, education, experiences, profile, skills } from '../../data/profile';

const margin = 17;
const top = 20;
const bottom = 277;
const width = 210 - 2 * margin;
const line = 4.5;
const ink = '#172722';
const teal = '#145649';
const muted = '#3e514a';

function printable(value: string): string {
  return value.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\u00a0/g, ' ');
}

/** Build text directly on A4 pages; the web layout and theme do not affect the PDF. */
export function createResumePdf(): jsPDF {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true, putOnlyUsedFonts: true });
  pdf.addFileToVFS('FieldSans-Regular.ttf', pdfRegular);
  pdf.addFont('FieldSans-Regular.ttf', 'FieldSans', 'normal');
  pdf.addFileToVFS('FieldSans-Bold.ttf', pdfBold);
  pdf.addFont('FieldSans-Bold.ttf', 'FieldSans', 'bold');
  pdf.setProperties({ title: profile.name + ' | Résumé', author: profile.name, subject: 'Professional résumé' });
  let y = top;

  function font(size: number, bold = false, color = ink): void {
    pdf.setFont('FieldSans', bold ? 'bold' : 'normal');
    pdf.setFontSize(size);
    pdf.setTextColor(color);
  }

  function wrap(text: string, size = 10, indent = 0): string[] {
    font(size);
    return pdf.splitTextToSize(printable(text), width - indent);
  }

  function page(): void {
    pdf.addPage();
    font(10, true, teal);
    pdf.text(printable(profile.name) + '  |  Résumé', margin, 16);
    pdf.setDrawColor('#c8d6d0');
    pdf.line(margin, 19, margin + width, 19);
    y = 25;
  }

  function reserve(space: number): void {
    if (y + space > bottom) page();
  }

  function lines(rows: string[], options: { size?: number; indent?: number; bold?: boolean; color?: string } = {}): void {
    for (const row of rows) {
      reserve(line);
      font(options.size ?? 10, options.bold, options.color);
      pdf.text(row, margin + (options.indent ?? 0), y);
      y += line;
    }
  }

  function paragraph(text: string, size = 10, color = ink): void {
    lines(wrap(text, size), { size, color });
  }

  function section(title: string, firstBlock = 2 * line): void {
    reserve(10 + firstBlock);
    y += 3;
    font(10.5, true, teal);
    pdf.text(title.toUpperCase(), margin, y);
    pdf.setDrawColor('#c8d6d0');
    pdf.line(margin, y + 1.6, margin + width, y + 1.6);
    y += 6;
  }

  function bulletRows(entries: string[]): string[][] {
    return entries.map(value => wrap(value, 10, 4));
  }

  function bullet(rows: string[]): void {
    reserve(Math.min(rows.length, 2) * line);
    pdf.setFillColor(teal);
    pdf.circle(margin + 1, y - 1.05, 0.48, 'F');
    lines(rows, { indent: 4 });
  }

  font(25, true);
  pdf.text(printable(profile.name), margin, y + 3);
  y += 10;
  font(12, true, teal);
  pdf.text(printable(profile.title), margin, y);
  y += 5;
  paragraph([profile.location, profile.email, profile.phone].join('  |  '), 9, muted);
  paragraph(profile.website, 9, muted);
  y += 2;

  section('Profile');
  paragraph(profile.summary);

  const jobHeight = (job: typeof experiences[number]) =>
    2 * line + bulletRows(job.responsibilities).reduce((sum, rows) => sum + rows.length * line, 0) + 1.5;

  section('Experience', experiences.length ? jobHeight(experiences[0]) : 2 * line);
  for (const job of experiences) {
    reserve(jobHeight(job));
    lines([printable(job.position + ' | ' + job.company)], { size: 10.5, bold: true });
    lines([printable(job.period)], { size: 9.5, color: muted });
    bulletRows(job.responsibilities).forEach(bullet);
    y += 1.5;
  }

  section('Education', 3 * line);
  for (const item of education) {
    reserve(2 * line + 1.5);
    lines([printable(item.degree)], { size: 10.5, bold: true });
    paragraph([item.school, item.year, item.description].filter(Boolean).join('  |  '), 9.5, muted);
    y += 1;
  }

  section('Skills', 3 * line);
  paragraph('Familiar with: ' + [...skills.languages, ...skills.frameworks, ...skills.tools, ...skills.databases].join(', '));
  paragraph('IT & support: ' + skills.support.join(', '));
  paragraph('Soft skills: ' + skills.softSkills.join(', '));

  section('Achievements', 2 * line);
  bulletRows(achievements).forEach(bullet);

  const total = pdf.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    pdf.setPage(i);
    pdf.setDrawColor('#c8d6d0');
    pdf.line(margin, 283, margin + width, 283);
    font(8.5, false, muted);
    pdf.text(i + ' / ' + total, margin + width, 288, { align: 'right' });
  }
  return pdf;
}
