import { registerAs } from "@nestjs/config";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { ConfigType } from "src/common/constants";

export const mailConfig = registerAs(ConfigType.MAIL, (): SMTPTransport.Options & { sender: string } => ({

    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: process.env.MAIL_SECURE === 'true',

    auth: {
        user: process.env.MAIL_USER!,
        pass: process.env.MAIL_PASSWORD
    },

    tls: {
        rejectUnauthorized: process.env.MAIL_REJECT_UNAUTHORIZED !== 'false',
    },

    sender: process.env.MAIL_SENDER!
}))