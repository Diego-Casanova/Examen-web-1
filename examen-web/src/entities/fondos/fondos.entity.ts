import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from '../usuario/usuario.entity';

@Entity()
export class Fondos {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  usuarioId: number;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;

  @ManyToOne(() => Usuario, (usuario) => usuario.fondos)
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;
}
