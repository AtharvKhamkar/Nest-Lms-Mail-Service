import { Module } from "@nestjs/common";
import { MailController } from "./mail.controller";
import { MailService } from "./mail.service";
import { TemplatesRenderer } from "./templates.renderer";
import { MailerService } from "src/infrastructure/mailer/mailer.service";
import { MailerModule } from "src/infrastructure/mailer/mailer.module";


@Module({
    imports: [MailerModule],
    controllers: [MailController],
    providers: [MailService, TemplatesRenderer],
    exports: []
})

export class MailModule { };
