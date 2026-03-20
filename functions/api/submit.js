export async function onRequestPost(context) {
  const origin = new URL(context.request.url).origin;

  try {
    const data = await context.request.formData();
    const name = data.get("name") || "";
    const email = data.get("email") || "";
    const service = data.get("service") || "";
    const message = data.get("message") || "";

    if (!name || !email || !service) {
      return Response.redirect(`${origin}/#contact?status=error`, 303);
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: `Coastal Code <${context.env.FROM_EMAIL || "onboarding@resend.dev"}>`,
        to: ["contact@coastalcode.com.au"],
        subject: `New enquiry from ${name} — ${service}`,
        reply_to: email,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Service: ${service}`,
          ``,
          `Message:`,
          message || "(no message)",
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      return Response.redirect(`${origin}/#contact?status=error`, 303);
    }

    return Response.redirect(`${origin}/#contact?status=success`, 303);
  } catch {
    return Response.redirect(`${origin}/#contact?status=error`, 303);
  }
}
