import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { DRAUsersPlatform } from './DRAUsersPlatform.js';
import { DRAArticleCategory } from './DRAArticleCategory.js';
import { DRAArticleVersion } from './DRAArticleVersion.js';
import { DRAAuthor } from './DRAAuthor.js';
import { DRAHub } from './DRAHub.js';
import { EPublishStatus } from '../types/EPublishStatus.js';
@Entity('dra_articles')
export class DRAArticle {
  @PrimaryGeneratedColumn()
  id!: number;
  @Column({ type: 'varchar', length: 512 })
  title!: string;
  @Column({ type: 'text' })
  content!: string;
  @Column({ type: 'text', nullable: true })
  content_markdown?: string;
  @Column({ type: 'enum', enum: [EPublishStatus.PUBLISHED, EPublishStatus.DRAFT] })
  publish_status!: EPublishStatus;
  @Column({ type: 'varchar', length: 255 })
  slug!: string;
  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @ManyToOne(() => DRAUsersPlatform, (usersPlatform) => usersPlatform.articles, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'users_platform_id', referencedColumnName: 'id' })
  users_platform!: Relation<DRAUsersPlatform>

  @ManyToOne(() => DRAAuthor, (author) => author.articles, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'author_id', referencedColumnName: 'id' })
  author?: Relation<DRAAuthor> | null

  @Column({ type: 'integer', nullable: true })
  hub_id?: number | null;

  @ManyToOne(() => DRAHub, (hub) => hub.articles, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'hub_id', referencedColumnName: 'id' })
  hub?: Relation<DRAHub> | null
  
  @OneToMany(() => DRAArticleCategory, (dataArticleCategory) => dataArticleCategory.article)
  dra_articles_categories!: Relation<DRAArticleCategory>[]

  @OneToMany(() => DRAArticleVersion, (version) => version.article)
  dra_article_versions!: Relation<DRAArticleVersion>[]

}