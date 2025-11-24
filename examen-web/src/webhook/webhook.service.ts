import { Injectable } from '@nestjs/common';
import { NotificationsGateway } from '../websocket/notifications.gateway';

@Injectable()
export class WebhookService {
  constructor(private readonly notificationsGateway: NotificationsGateway) {}

  async processNotification(notification: {
    id: number;
    operacion: string;
    entidad: string;
    datos: any;
  }) {
    // Lógica adicional del webhook (logs, validaciones, transformaciones, etc.)
    console.log('Webhook recibió notificación:', notification);

    // Agregar timestamp
    const enrichedNotification = {
      ...notification,
      timestamp: new Date().toISOString(),
    };

    // Emitir a través del WebSocket
    this.notificationsGateway.emitNotification(enrichedNotification);

    return {
      success: true,
      message: 'Notificación procesada y emitida',
      data: enrichedNotification,
    };
  }
}
