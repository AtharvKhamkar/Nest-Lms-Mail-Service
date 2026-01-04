import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MailModule } from './modules/mails/mail.module';
import { ConfigModule } from '@nestjs/config';
import { mailConfig } from './config/mail.config';
import { MailerModule } from './infrastructure/mailer/mailer.module';

@Module({
  imports: [
    //Config modules
    ConfigModule.forRoot({
      isGlobal: true,
      load: [mailConfig]
    }),

    //feature modules
    MailerModule,
    MailModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
