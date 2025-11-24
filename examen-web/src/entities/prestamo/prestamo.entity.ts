import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from '../usuario/usuario.entity';

@Entity()
export class Prestamo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  usuarioId: number;

  @Column('decimal', { precision: 10, scale: 2 })
  montoPrestamo: number;

  @Column('decimal', { precision: 5, scale: 2 })
  tasaInteres: number;

  @Column()
  plazo: number;

  @Column('decimal', { precision: 10, scale: 2 })
  cuotaMensual: number;

  @Column('decimal', { precision: 10, scale: 2 })
  interesesTotales: number;

  @Column('decimal', { precision: 10, scale: 2 })
  totalPagar: number;

  @ManyToOne(() => Usuario, (usuario) => usuario.prestamos)
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;
}
