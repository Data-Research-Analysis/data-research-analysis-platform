import {
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    Relation,
    UpdateDateColumn,
} from 'typeorm';
import { DRAArticle } from './DRAArticle.js';

@Entity('dra_hubs')
export class DRAHub {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255, unique: true })
    slug!: string;

    @Column({ type: 'varchar', length: 255 })
    label!: string;

    @Column({ type: 'varchar', length: 500 })
    url!: string;

    @Column({ type: 'varchar', length: 255 })
    anchor!: string;

    @Column({ type: 'integer', default: 0 })
    sort_order!: number;

    @Column({ type: 'boolean', default: true })
    active!: boolean;

    @CreateDateColumn({ type: 'timestamptz' })
    created_at!: Date;

    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at!: Date;

    @OneToMany(() => DRAArticle, (article) => article.hub)
    articles!: Relation<DRAArticle>[];
}