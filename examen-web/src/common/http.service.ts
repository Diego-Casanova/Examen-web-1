import { Injectable } from '@nestjs/common';

@Injectable()
export class HttpService {
  async post(url: string, data: any): Promise<any> {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        console.error(`Error en POST ${url}:`, response.statusText);
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error(`Error al llamar webhook ${url}:`, error);
      return null;
    }
  }
}
