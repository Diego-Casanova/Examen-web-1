import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class GraphQLRestService {
  private readonly baseUrl = 'http://localhost:3000';

  async getUsuarios(): Promise<any[]> {
    const response = await axios.get(`${this.baseUrl}/usuario`);
    return response.data;
  }

  async getUsuario(id: number): Promise<any> {
    const response = await axios.get(`${this.baseUrl}/usuario/${id}`);
    return response.data;
  }

  async getFondos(): Promise<any[]> {
    const response = await axios.get(`${this.baseUrl}/fondos`);
    return response.data;
  }

  async getFondosByUsuario(usuarioId: number): Promise<any[]> {
    const response = await axios.get(
      `${this.baseUrl}/fondos/usuario/${usuarioId}`,
    );
    return response.data;
  }

  async getPrestamos(): Promise<any[]> {
    const response = await axios.get(`${this.baseUrl}/prestamo`);
    return response.data;
  }

  async getPrestamosByUsuario(usuarioId: number): Promise<any[]> {
    const response = await axios.get(
      `${this.baseUrl}/prestamo/usuario/${usuarioId}`,
    );
    return response.data;
  }
}
