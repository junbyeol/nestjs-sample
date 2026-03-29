import { EntitySubscriberInterface, SoftRemoveEvent } from 'typeorm';
import { Project } from 'src/projects/project.entity';
import { Chore } from 'src/projects/chore.entity';

export class ProjectSubscriber implements EntitySubscriberInterface<Project> {
  listenTo() {
    return Project;
  }

  async afterSoftRemove(event: SoftRemoveEvent<Project>): Promise<void> {
    const project = event.entity ?? event.databaseEntity;
    if (!project?.id) {
      return;
    }

    const choreRepo = event.manager.getRepository(Chore);
    const chores = await choreRepo.find({ where: { projectId: project.id } });

    if (chores.length === 0) {
      return;
    }

    await choreRepo.softRemove(chores);
  }
}
