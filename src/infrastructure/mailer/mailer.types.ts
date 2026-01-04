export interface SendMailOptions {
    to: string;
    subject: string;
    html: string;
    cc?: string;
    bcc?: string;
}