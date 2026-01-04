export const MAIL_QUEUE = 'mail_queue';

export enum MailEvent {
    SEND_WELCOME = 'send_welcome_email',
    FORGOT_PASSWORD = 'forgot_password_email'
}

export interface WelcomeEmailEventPayload {
    email: string,
    name: string
}

export interface ForgotPasswordEmailEventPayload {
    email: string,
    name: string,
    otp: string,
    expiresAt: string
}

export interface TemplatesRendererOptions{
    templateName: string,
    variables: Record<string, string>,
}