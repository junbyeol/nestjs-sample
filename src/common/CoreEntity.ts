import { randomBytes } from 'crypto';
import {
  BeforeInsert,
  BaseEntity,
  CreateDateColumn,
  DeleteDateColumn,
  PrimaryColumn,
  UpdateDateColumn,
  VersionColumn,
} from 'typeorm';

export abstract class CoreEntity extends BaseEntity {
  @PrimaryColumn({ type: 'varchar' })
  id: string;

  @CreateDateColumn({ type: 'datetime' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'datetime' })
  deletedAt: Date | null;

  @VersionColumn({ type: 'int' })
  version: number;

  @BeforeInsert()
  createId() {
    if (this.id) {
      return;
    }
    const timePart = Date.now().toString(36);
    const randomPart = randomBytes(8).toString('hex');
    this.id = `${timePart}_${randomPart}`;
  }
}
