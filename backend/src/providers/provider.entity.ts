import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm'; import { Service } from './service.entity';
@Entity() export class Provider { @PrimaryGeneratedColumn() id:number; @Column() name:string; @Column({default:''}) category:string; @Column({default:''}) area:string; @Column({default:''}) slug:string; @OneToMany(()=>Service,s=>s.provider) services:Service[]; }
