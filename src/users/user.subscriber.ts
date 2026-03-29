import { EntitySubscriberInterface, SoftRemoveEvent } from 'typeorm';
import { User } from 'src/users/user.entity';
import { Project } from 'src/projects/project.entity';

export class UserSubscriber implements EntitySubscriberInterface<User> {
  listenTo() {
    return User;
  }

  async afterSoftRemove(event: SoftRemoveEvent<User>): Promise<void> {
    const user = event.entity ?? event.databaseEntity;
    if (!user?.id) {
      return;
    }

    const projectRepo = event.manager.getRepository(Project);
    const projects = await projectRepo
      .createQueryBuilder('p')
      .where('p.user_id = :id', { id: user.id })
      .getMany();

    if (projects.length === 0) {
      return;
    }

    await projectRepo.softRemove(projects);
  }
}
