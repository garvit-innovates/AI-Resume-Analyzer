const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MARGIN_X = 48;
const MARGIN_TOP = 52;
const MARGIN_BOTTOM = 48;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const FONT_SIZES = {
  title: 24,
  heading: 17,
  subheading: 12,
  body: 11,
  small: 9,
};

function pdfEscape(value = "") {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/\r/g, "")
    .replace(/\n/g, " ");
}

function safeFileName(value = "resume-report") {
  const sanitized = String(value)
    .replace(/\.[^.]+$/, "")
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);
      const isControl = code >= 0 && code <= 31;
      return isControl || '<>:"/\\|?*'.includes(char) ? "-" : char;
    })
    .join("")
    .replace(/\s+/g, " ")
    .trim();

  return sanitized || "resume-report";
}

function textWidth(text, size) {
  return String(text).length * size * 0.52;
}

function wrapText(text, maxWidth, size) {
  const normalized = String(text || "").replace(/\s+/g, " ").trim();

  if (!normalized) return [];

  const words = normalized.split(" ");
  const lines = [];
  let current = words[0] || "";

  for (let index = 1; index < words.length; index += 1) {
    const candidate = `${current} ${words[index]}`;
    if (textWidth(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[index];
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

function createPdfDocument() {
  const pages = [[]];
  let currentPageIndex = 0;
  let cursorY = PAGE_HEIGHT - MARGIN_TOP;

  function currentPage() {
    return pages[currentPageIndex];
  }

  function addPage() {
    pages.push([]);
    currentPageIndex += 1;
    cursorY = PAGE_HEIGHT - MARGIN_TOP;
  }

  function ensureSpace(heightNeeded) {
    if (cursorY - heightNeeded < MARGIN_BOTTOM) {
      addPage();
    }
  }

  function line(text, options = {}) {
    const {
      x = MARGIN_X,
      size = FONT_SIZES.body,
      leading = size + 4,
      color = "0 0 0",
      font = "/F1",
    } = options;

    ensureSpace(leading);
    currentPage().push(`BT ${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${cursorY} Tm (${pdfEscape(text)}) Tj ET`);
    cursorY -= leading;
  }

  function spacer(height) {
    ensureSpace(height);
    cursorY -= height;
  }

  function divider() {
    ensureSpace(14);
    const y = cursorY;
    currentPage().push(`0.85 0.9 0.96 RG 1 w ${MARGIN_X} ${y} m ${PAGE_WIDTH - MARGIN_X} ${y} l S`);
    cursorY -= 14;
  }

  function paragraph(text, options = {}) {
    const {
      x = MARGIN_X,
      width = CONTENT_WIDTH,
      size = FONT_SIZES.body,
      leading = size + 5,
      color = "0.23 0.3 0.4",
      font = "/F1",
    } = options;

    const lines = wrapText(text, width, size);
    lines.forEach((entry) => line(entry, { x, size, leading, color, font }));
  }

  function bulletList(items, options = {}) {
    const {
      x = MARGIN_X + 10,
      width = CONTENT_WIDTH - 10,
      size = FONT_SIZES.body,
      color = "0.12 0.17 0.24",
      bulletColor = "0.12 0.7 0.83",
    } = options;

    if (!items.length) {
      paragraph("Not available.", { x, width, size, color: "0.45 0.51 0.58" });
      return;
    }

    items.forEach((item) => {
      const bulletY = cursorY - 4;
      ensureSpace(size + 6);
      currentPage().push(`${bulletColor} rg ${x - 8} ${bulletY} 3 3 re f`);
      paragraph(item, { x, width, size, color });
      spacer(2);
    });
  }

  function sectionTitle(title, score, status) {
    line(title, { size: FONT_SIZES.heading, leading: 24, color: "0.05 0.1 0.22", font: "/F2" });
    if (typeof score === "number") {
      line(`Score: ${score}/100   Status: ${status || "Review"}`, {
        size: FONT_SIZES.small,
        leading: 16,
        color: "0.02 0.58 0.72",
        font: "/F2",
      });
    }
  }

  return {
    line,
    spacer,
    divider,
    paragraph,
    bulletList,
    sectionTitle,
    ensureSpace,
    getPages: () => pages,
  };
}

function buildReportBlocks(report) {
  return [
    { type: "title", text: "ResumeX.ai Report" },
    { type: "subtitle", text: report.fileName || "Resume Report" },
    { type: "paragraph", text: report.summary || "" },
    { type: "spacer", size: 10 },
    { type: "meta", items: [
      `Overall Score: ${report.overallScore || 0}/100`,
      `Role: ${report.role || "General"}`,
      `Analyzed On: ${new Date(report.createdAt || Date.now()).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`,
      `Keyword Coverage: ${report.visualInsights?.keywordMatch?.coverage || 0}%`,
      `Keyword Match: ${report.visualInsights?.keywordMatch?.matched || 0} matched / ${report.visualInsights?.keywordMatch?.missing || 0} missing`,
      `Missing Skills: ${report.extractedData?.missingSkills?.length || 0}`,
      `Warnings: ${report.smartWarnings?.length || 0}`,
    ] },
    { type: "divider" },
    ...[
      report.sections?.overview,
      report.sections?.contactDetails,
      report.sections?.skills,
      report.sections?.experience,
      report.sections?.education,
      report.sections?.projects,
      report.sections?.keywordOptimization,
      report.sections?.formattingPresentation,
    ]
      .filter(Boolean)
      .flatMap((section) => ([
        { type: "section", title: section.title, score: section.score, status: section.status, summary: section.summary },
        { type: "subheading", text: "Good" },
        { type: "list", items: section.suggestions || [] },
        { type: "subheading", text: "Issues" },
        { type: "list", items: section.issues || [] },
        { type: "subheading", text: "Before" },
        { type: "paragraph", text: section.before || "No baseline example available." },
        { type: "subheading", text: "After" },
        { type: "paragraph", text: section.after || "No rewrite example available yet." },
        { type: "divider" },
      ])),
    { type: "section", title: "Strengths" },
    { type: "list", items: report.strengths || [] },
    { type: "section", title: "Weaknesses" },
    { type: "list", items: report.weaknesses || [] },
    { type: "section", title: "Smart Warnings" },
    { type: "list", items: report.smartWarnings || [] },
    { type: "section", title: "Extracted Details" },
    {
      type: "list",
      items: [
        `Email: ${report.extractedData?.email || "Missing"}`,
        `Phone: ${report.extractedData?.phone || "Missing"}`,
        `LinkedIn: ${report.extractedData?.linkedin || "Missing"}`,
        `Portfolio: ${report.extractedData?.portfolio || "Missing"}`,
        `Experience Years: ${report.extractedData?.experienceYears || "Not clearly stated"}`,
      ],
    },
  ];
}

function renderBlocksToPages(report) {
  const pdf = createPdfDocument();
  const blocks = buildReportBlocks(report);

  blocks.forEach((block) => {
    switch (block.type) {
      case "title":
        pdf.line(block.text, { size: FONT_SIZES.small, leading: 18, color: "0.02 0.58 0.72", font: "/F2" });
        break;
      case "subtitle":
        pdf.line(block.text, { size: FONT_SIZES.title, leading: 32, color: "0.05 0.1 0.22", font: "/F2" });
        break;
      case "section":
        pdf.spacer(6);
        pdf.sectionTitle(block.title, block.score, block.status);
        if (block.summary) {
          pdf.paragraph(block.summary, { color: "0.28 0.34 0.42" });
        }
        pdf.spacer(4);
        break;
      case "subheading":
        pdf.line(block.text, { size: FONT_SIZES.subheading, leading: 18, color: "0.02 0.58 0.72", font: "/F2" });
        break;
      case "paragraph":
        pdf.paragraph(block.text || "Not available.");
        pdf.spacer(4);
        break;
      case "list":
        pdf.bulletList(block.items || []);
        pdf.spacer(4);
        break;
      case "meta":
        block.items.forEach((item) => pdf.paragraph(item, { color: "0.12 0.17 0.24", font: "/F2" }));
        pdf.spacer(4);
        break;
      case "divider":
        pdf.divider();
        break;
      case "spacer":
        pdf.spacer(block.size || 8);
        break;
      default:
        break;
    }
  });

  return pdf.getPages();
}

function buildPdfBlob(pages) {
  const objects = [];

  function addObject(content) {
    objects.push(content);
    return objects.length;
  }

  const fontRegularId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const fontBoldId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

  const pageIds = [];

  pages.forEach((commands) => {
    const stream = commands.join("\n");
    const contentId = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(
      `<< /Type /Page /Parent PAGES_REF 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  });

  const pagesId = addObject(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);

  pageIds.forEach((id) => {
    objects[id - 1] = objects[id - 1].replace("PAGES_REF", String(pagesId));
  });

  const catalogId = addObject(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

export function downloadReportPdf(report) {
  const pages = renderBlocksToPages(report);
  const blob = buildPdfBlob(pages);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${safeFileName(report.fileName)}-ResumeX-report.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
