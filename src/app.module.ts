import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { Project } from './projects/project.entity';
import { Chore } from './projects/chore.entity';
import { UserSubscriber } from './users/user.subscriber';
import { ProjectSubscriber } from './projects/project.subscriber';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test',
      entities: [User, Project, Chore],
      subscribers: [UserSubscriber, ProjectSubscriber],
      synchronize: false,
      retryAttempts: 3,
      retryDelay: 5000,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
