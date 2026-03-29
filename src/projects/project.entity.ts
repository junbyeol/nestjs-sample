import { Entity, Column, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { CoreEntity } from 'src/common/CoreEntity';
import { User } from 'src/users/user.entity';
import { Chore } from './chore.entity';

@Entity()
export class Project extends CoreEntity {
  @Column({ type: 'varchar' })
  title: string;

  @ManyToOne(() => User, (user) => user.projects)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => Chore, (chore) => chore.project)
  chores: Chore[];
}
