function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    const expectedSecret = PropertiesService.getScriptProperties().getProperty("APPS_SCRIPT_SECRET");

    if (expectedSecret && body.secret !== expectedSecret) {
      return jsonResponse({ ok: false, message: "Unauthorized request." });
    }

    if (!body.to || !body.subject || !body.html) {
      return jsonResponse({ ok: false, message: "Missing required email fields." });
    }

    MailApp.sendEmail({
      to: body.to,
      subject: body.subject,
      htmlBody: body.html,
      name: body.fromName || "ResumeX.ai",
    });

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, message: error.message || "Failed to send email." });
  }
}
