import { jsPDF } from 'jspdf';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';

export const ACADEMIC_CV_FILENAME = 'Prof_Dr_Arvind_K_Sharma_Academic_CV.pdf';

export function buildAcademicCvPdf(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const maxWidth = pageWidth - marginX * 2;
  let y = 52;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 52) {
      doc.addPage();
      y = 52;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(13, 34, 27);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(44, 98, 20);
    doc.setLineWidth(0.9);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 16;
  };

  const writeWrapped = (
    text: string,
    options: {
      font?: 'times' | 'helvetica';
      style?: 'normal' | 'bold' | 'italic';
      size?: number;
      color?: [number, number, number];
      indent?: number;
      lineGap?: number;
      afterGap?: number;
    } = {}
  ) => {
    const {
      font = 'helvetica',
      style = 'normal',
      size = 10,
      color = [17, 25, 22],
      indent = 0,
      lineGap = 14,
      afterGap = 4,
    } = options;

    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, maxWidth - indent) as string[];
    ensureSpace(lines.length * lineGap + afterGap);
    for (const line of lines) {
      doc.text(line, marginX + indent, y);
      y += lineGap;
    }
    y += afterGap;
  };

  // Header Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(44, 98, 20);
  doc.text('CURRICULUM VITAE · ACADEMIC LEADERSHIP PROFILE', marginX, y);
  y += 22;

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(13, 34, 27);
  doc.text(profileData.fullName, marginX, y);
  y += 16;

  writeWrapped(`${profileData.primaryDesignation} — ${profileData.primaryInstitution}`, {
    font: 'helvetica',
    style: 'bold',
    size: 10.5,
    color: [21, 53, 43],
    lineGap: 14,
    afterGap: 2,
  });

  writeWrapped(
    `${profileData.institutionLocation} · ${profileData.contact.officialEmail.value} · ${profileData.contact.officePhone.value}`,
    {
      font: 'helvetica',
      style: 'normal',
      size: 9,
      color: [76, 90, 84],
      lineGap: 13,
      afterGap: 6,
    }
  );

  doc.setDrawColor(13, 34, 27);
  doc.setLineWidth(1.4);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 14;

  // Executive Summary
  writeWrapped(profileData.heroSummary, {
    font: 'times',
    style: 'normal',
    size: 10.5,
    color: [26, 32, 44],
    lineGap: 15,
    afterGap: 6,
  });

  // Academic Qualifications
  drawSectionHeading('Academic Qualifications');
  for (const edu of educationTimeline) {
    ensureSpace(28);
    writeWrapped(`${edu.degree} (${edu.specialization}) — ${edu.period}`, {
      font: 'helvetica',
      style: 'bold',
      size: 10,
      color: [13, 34, 27],
      lineGap: 13,
      afterGap: 1,
    });
    writeWrapped(`${edu.institution}`, {
      font: 'helvetica',
      style: 'normal',
      size: 9,
      color: [44, 98, 20],
      indent: 8,
      lineGap: 12,
      afterGap: 2,
    });
    writeWrapped(edu.description, {
      font: 'helvetica',
      style: 'normal',
      size: 8.8,
      color: [76, 90, 84],
      indent: 8,
      lineGap: 12,
      afterGap: 6,
    });
  }

  // Institutional Leadership & Governance
  drawSectionHeading('Institutional Leadership & Experience');
  for (const role of leadershipExperience) {
    ensureSpace(34);
    writeWrapped(`${role.position} (${role.duration})`, {
      font: 'helvetica',
      style: 'bold',
      size: 10,
      color: [13, 34, 27],
      lineGap: 13,
      afterGap: 1,
    });
    writeWrapped(`${role.organization} · ${role.location}`, {
      font: 'helvetica',
      style: 'normal',
      size: 9,
      color: [44, 98, 20],
      indent: 8,
      lineGap: 12,
      afterGap: 2,
    });
    if (role.responsibilities[0]) {
      writeWrapped(role.responsibilities[0], {
        font: 'helvetica',
        style: 'normal',
        size: 9,
        color: [36, 48, 42],
        indent: 8,
        lineGap: 12,
        afterGap: 7,
      });
    }
  }

  // Selected Publications
  drawSectionHeading('Selected Books & Scholarly Publications');
  for (const pub of publicationsCatalog.slice(0, 8)) {
    ensureSpace(28);
    writeWrapped(`${pub.title} (${pub.year})`, {
      font: 'times',
      style: 'bold',
      size: 10.5,
      color: [13, 34, 27],
      lineGap: 13,
      afterGap: 1,
    });
    writeWrapped(
      `${pub.authors} · ${pub.venue} · ${pub.identifierLabel}: ${pub.identifierValue}`,
      {
        font: 'helvetica',
        style: 'normal',
        size: 8.8,
        color: [76, 90, 84],
        indent: 8,
        lineGap: 12,
        afterGap: 6,
      }
    );
  }

  // Doctoral Research Supervision
  drawSectionHeading('Doctoral (Ph.D.) Research Supervision');
  for (const scholar of phdGuidanceRecords) {
    ensureSpace(26);
    writeWrapped(`${scholar.scholarName} — ${scholar.status} (${scholar.yearOrStage})`, {
      font: 'helvetica',
      style: 'bold',
      size: 9.5,
      color: [13, 34, 27],
      lineGap: 13,
      afterGap: 1,
    });
    writeWrapped(`${scholar.topic} · ${scholar.university}`, {
      font: 'helvetica',
      style: 'normal',
      size: 8.8,
      color: [76, 90, 84],
      indent: 8,
      lineGap: 12,
      afterGap: 5,
    });
  }

  return doc;
}

export function downloadAcademicCvPdf(): void {
  const doc = buildAcademicCvPdf();
  const pdfBlob = doc.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = ACADEMIC_CV_FILENAME;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 1500);
}
