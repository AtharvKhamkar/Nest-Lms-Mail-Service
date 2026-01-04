import { Inject, Injectable, Logger } from "@nestjs/common";
import { ForgotPasswordEmailEventPayload, TemplatesRendererOptions, WelcomeEmailEventPayload } from "./types/mail.types";
import { MailerService } from "src/infrastructure/mailer/mailer.service";
import { TemplatesRenderer } from "./templates.renderer";

@Injectable()
export class MailService {
    private readonly logger = new Logger(MailService.name);
    constructor(
        private readonly mailer: MailerService,
        private readonly renderer: TemplatesRenderer
    ) { }

    async sendWelcomeEmail(emailPayload: WelcomeEmailEventPayload) {
        const contentOptions: TemplatesRendererOptions = {
            templateName: 'welcome.html',
            variables: {
                email: emailPayload.email,
                name: emailPayload.name
            }
        }
        const html = await this.renderer.render(contentOptions);

        await this.mailer.send({
            to: emailPayload.email,
            subject: 'Welcome email',
            html: html
        })

        this.logger.log(`Welcome email send to ${emailPayload.email}`)

    }

    async sendForgotPasswordEmail(emailPayload: ForgotPasswordEmailEventPayload) {
        const contentOptions: TemplatesRendererOptions = {
            templateName: 'forgotpassword.html',
            variables: {
                email: emailPayload.email,
                name: emailPayload.name,
                otp: emailPayload.otp,
                expiresAt: emailPayload.expiresAt
            }
        }
        const html = await this.renderer.render(contentOptions);

        await this.mailer.send({
            to: emailPayload.email,
            subject: 'Forgot password',
            html: html
        })

        this.logger.log(`Forgot password email send to ${emailPayload.email}`)

    }
}