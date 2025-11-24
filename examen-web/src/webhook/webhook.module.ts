import { Module } from '@nestjs/common';
import { WebhookController } from './webhook.controller';
import { WebhookService } from './webhook.service';
import { NotificationsGateway } from '../websocket/notifications.gateway';

@Module({
  controllers: [WebhookController],
  providers: [WebhookService, NotificationsGateway],
  exports: [WebhookService],
})
export class WebhookModule {}
