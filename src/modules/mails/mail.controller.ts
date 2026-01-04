import { Controller } from "@nestjs/common";
import { MailService } from "./mail.service";
import { Ctx, EventPattern, Payload, RmqContext } from "@nestjs/microservices";
import * as mailTypes from "./types/mail.types";

@Controller()
export class MailController {
    constructor(
        private readonly mailService: MailService
    ) { }

    @EventPattern(mailTypes.MailEvent.SEND_WELCOME)
    async handleWelcomeEmail(
        @Payload() data: mailTypes.WelcomeEmailEventPayload,
        @Ctx() context: RmqContext
    ) {
        const channel = context.getChannelRef();
        const message = context.getMessage();

        try {
            await this.mailService.sendWelcomeEmail(data);
            channel.ack(message);
        } catch (error) {
            console.log(`ERROR :: MailController.handleWelcomeEmail :: ${error}`);
            channel.nack(message, false, true);

        }
    }

    //Forgot password mail event
    @EventPattern(mailTypes.MailEvent.FORGOT_PASSWORD)
    async handleForgotPasswordEmail(
        @Payload() data: mailTypes.ForgotPasswordEmailEventPayload,
        @Ctx() context: RmqContext
    ) {
        const channel = context.getChannelRef();
        const message = context.getMessage();

        try {
            await this.mailService.sendForgotPasswordEmail(data);
            channel.ack(message);
        } catch (error) {
            console.log(`ERROR :: MailController.handleForgotPasswordEmail :: ${error}`);
            channel.nack(message, false, true);

        }
    }
}