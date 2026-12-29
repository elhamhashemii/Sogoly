import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm'; import { Provider } from './provider.entity';
@Entity() export class Service { @PrimaryGeneratedColumn() id:number; @Column() name:string; @Column() duration:number; @ManyToOne(()=>Provider,p=>p.services,{onDelete:'CASCADE'}) provider:Provider; }
