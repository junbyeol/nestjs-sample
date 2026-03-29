import { Entity, Column, JoinColumn, ManyToOne, RelationId } from 'typeorm';
import { CoreEntity } from 'src/common/CoreEntity';
import { Project } from './project.entity';

@Entity()
export class Chore extends CoreEntity {
  @Column({ type: 'date' })
  date: Date;

  @Column({ type: 'boolean' })
  completed: boolean;

  @ManyToOne(() => Project, (project) => project.chores)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  /** DB `project_id`. `find` / `where`에서 관계 객체 없이 필터링할 때 사용. */
  @RelationId((chore: Chore) => chore.project)
  projectId: string;
}
