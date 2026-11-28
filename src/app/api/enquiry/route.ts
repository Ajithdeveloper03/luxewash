import { connect as connectTls, type TLSSocket } from "node:tls";

export const runtime = "nodejs";

const allowedServiceTypes = new Set([
  "Hotels & Resorts",
  "Healthcare & Institutions",
  "Hospitals & Healthcare",
  "Restaurants & Catering",
  "Residences",
  "Workwear & Bulk Linen",
  "Homes & Households",
  "Other Business",
]);

function readSmtpReply(socket: TLSSocket) {
  return new Promise<string>((resolve, reject) => {
    let buffer = "";
    const lines: string[] = [];

    const cleanup = () => {
      socket.off("data", onData);
      socket.off("error", onError);
      socket.off("close", onClose);
    };
    const onError = (error: Error) => {
      cleanup();
      reject(error);
    };
    const onClose = () => {
      cleanup();
      reject(new Error("SMTP connection closed unexpectedly."));
    };
    const onData = (chunk: Buffer) => {
      buffer += chunk.toString("utf8");
      const receivedLines = buffer.split("\n");
      buffer = receivedLines.pop() ?? "";

      for (const rawLine of receivedLines) {
        const line = rawLine.replace(/\r$/, "");
        lines.push(line);
        if (/^\d{3} /.test(line)) {
          cleanup();
          resolve(lines.join("\n"));
          return;
        }
      }
    };

    socket.on("data", onData);
    socket.on("error", onError);
    socket.on("close", onClose);
  });
}

async function smtpCommand(socket: TLSSocket, command: string, expectedCodes: number[]) {
  const replyPromise = readSmtpReply(socket);
  socket.write(`${command}\r\n`);
  const reply = await replyPromise;
  const status = Number(reply.slice(0, 3));
  if (!expectedCodes.includes(status)) {
    throw new Error(`SMTP command failed with status ${status}.`);
  }
}

function encodeMimeBody(value: string) {
  return Buffer.from(value, "utf8").toString("base64").match(/.{1,76}/g)?.join("\r\n") ?? "";
}

async function sendEnquiryEmail({
  host,
  port,
  user,
  password,
  recipient,
  name,
  email,
  phone,
  serviceType,
}: {
  host: string;
  port: number;
  user: string;
  password: string;
  recipient: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
}) {
  const socket = connectTls({ host, port, servername: host });
  socket.setTimeout(20_000, () => socket.destroy(new Error("SMTP connection timed out.")));
  const greetingPromise = readSmtpReply(socket);

  try {
    await new Promise<void>((resolve, reject) => {
      socket.once("secureConnect", resolve);
      socket.once("error", reject);
    });

    const greetingReply = await greetingPromise;
    if (!greetingReply.startsWith("220 ")) throw new Error("SMTP server did not accept the connection.");

    await smtpCommand(socket, `EHLO ${host}`, [250]);
    await smtpCommand(socket, "AUTH LOGIN", [334]);
    await smtpCommand(socket, Buffer.from(user).toString("base64"), [334]);
    await smtpCommand(socket, Buffer.from(password.replace(/\s+/g, "")).toString("base64"), [235]);
    await smtpCommand(socket, `MAIL FROM:<${user}>`, [250]);
    await smtpCommand(socket, `RCPT TO:<${recipient}>`, [250, 251]);
    await smtpCommand(socket, "DATA", [354]);

    const textBody = [
      "A new enquiry was submitted from the LuxeWash website.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service type: ${serviceType}`,
    ].join("\n");
    const message = [
      `From: LuxeWash Website <${user}>`,
      `To: ${recipient}`,
      `Reply-To: ${email}`,
      `Subject: New LuxeWash enquiry: ${serviceType}`,
      "MIME-Version: 1.0",
      'Content-Type: text/plain; charset="utf-8"',
      "Content-Transfer-Encoding: base64",
      "",
      encodeMimeBody(textBody),
      "",
    ].join("\r\n").replace(/\r?\n/g, "\r\n").replace(/^\./gm, "..");

    const sendDataReply = readSmtpReply(socket);
    socket.write(`${message}\r\n.\r\n`);
    const dataReply = await sendDataReply;
    if (!dataReply.startsWith("250 ")) throw new Error("SMTP server did not accept the email.");

    await smtpCommand(socket, "QUIT", [221]);
  } finally {
    await greetingPromise.catch(() => undefined);
    socket.end();
  }
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return Response.json({ error: "Please check the form and try again." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim().slice(0, 120) : "";
  const email = typeof fields.email === "string" ? fields.email.trim().slice(0, 254) : "";
  const phone = typeof fields.phone === "string" ? fields.phone.trim().slice(0, 50) : "";
  const serviceType = typeof fields.serviceType === "string" ? fields.serviceType : "";

  if (
    !name ||
    !phone ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !allowedServiceTypes.has(serviceType)
  ) {
    return Response.json({ error: "Enter a valid name, phone, email, and service type." }, { status: 400 });
  }

  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASS;
  const recipient = process.env.SMTP_TO;

  if (!user || !password || !recipient) {
    console.error("Enquiry email is missing SMTP configuration.");
    return Response.json({ error: "Email is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  try {
    await sendEnquiryEmail({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      user,
      password,
      recipient,
      name,
      email,
      phone,
      serviceType,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Failed to send LuxeWash enquiry email:", error);
    return Response.json({ error: "We could not send your enquiry. Please try again." }, { status: 502 });
  }
}
