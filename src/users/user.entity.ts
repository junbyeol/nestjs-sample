import { Entity, Column, OneToMany } from 'typeorm';
import { CoreEntity } from 'src/common/CoreEntity';
import { Project } from 'src/projects/project.entity';

@Entity()
export class User extends CoreEntity {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @OneToMany(() => Project, (project) => project.user)
  projects: Project[];
}
