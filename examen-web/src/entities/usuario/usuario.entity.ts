import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Fondos } from '../fondos/fondos.entity';
import { Prestamo } from '../prestamo/prestamo.entity';

@Entity()
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true })
  numeroCedula: string;

  @Column()
  email: string;

  @Column()
  telefono: string;

  @OneToMany(() => Fondos, (fondos) => fondos.usuario)
  fondos: Fondos[];

  @OneToMany(() => Prestamo, (prestamo) => prestamo.usuario)
  prestamos: Prestamo[];
}
