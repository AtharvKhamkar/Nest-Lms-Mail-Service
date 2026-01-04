import { Inject, Injectable, Logger } from "@nestjs/common";
import * as config from "@nestjs/config";
import { mailConfig } from "src/config/mail.config";
import * as nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { SendMailOptions } from "./mailer.types";

@Injectable()
export class MailerService {

    private readonly logger = new Logger(MailerService.name);
    private transporter: nodemailer.Transporter<SMTPTransport.SentMessageInfo>;


    constructor(
        @Inject(mailConfig.KEY)
        private readonly mail: config.ConfigType<typeof mailConfig>,
    ) {
        this.transporter = nodemailer.createTransport(this.mail);
    }

    async send(options: SendMailOptions) {
        const info = await this.transporter.sendMail({
            from: this.mail.sender,
            ...options
        });

        this.logger.log(`Mail send to ${options.to}`);

        return info;
    }
}
