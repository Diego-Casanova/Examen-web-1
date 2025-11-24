import { Controller, Post, Body } from '@nestjs/common';
import { WebhookService } from './webhook.service';

export class NotificationDto {
  id: number;
  operacion: string;
  entidad: string;
  datos: any;
}

@Controller('webhook')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  @Post('notificaciones')
  async handleNotification(@Body() notification: NotificationDto) {
    return this.webhookService.processNotification(notification);
  }
}
