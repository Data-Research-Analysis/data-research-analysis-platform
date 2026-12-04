import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { DRAProject } from './DRAProject.js';
import { DRAUsersPlatform } from './DRAUsersPlatform.js';

/**
 * Public share link for the GA4 acquisition view.
 *
 * The acquisition view is a live query (not a stored report), so the link
 * stores the filters that reproduce it — date preset, engaged-traffic flag and
 * the selected GA4 data source — against the project. One active key per
 * project, mirroring `dra_report_share_keys`.
 */
@Entity('dra_acquisition_share_keys')
export class DRAAcquisitionShareKey {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 1024, unique: true })
    key!: string;

    @Column({ type: 'timestamp' })
    created_at!: Date;

    @Column({ type: 'timestamp' })
    expiry_at!: Date;

    @Column({ type: 'varchar', length: 50, default: 'last_90_days' })
    preset!: string;

    @Column({ type: 'boolean', default: true, name: 'engaged_traffic_only' })
    engaged_traffic_only!: boolean;

    @Column({ type: 'int', nullable: true, name: 'data_source_id' })
    data_source_id!: number | null;

    @ManyToOne(() => DRAProject, { onDelete: 'CASCADE', nullable: false })
    @JoinColumn({ name: 'project_id', referencedColumnName: 'id' })
    project!: Relation<DRAProject>;

    @Column({ type: 'int', name: 'project_id' })
    project_id!: number;

    @ManyToOne(() => DRAUsersPlatform, { onDelete: 'CASCADE', nullable: false })
    @JoinColumn({ name: 'created_by', referencedColumnName: 'id' })
    creator!: Relation<DRAUsersPlatform>;

    @Column({ type: 'int', name: 'created_by' })
    created_by!: number;
}
