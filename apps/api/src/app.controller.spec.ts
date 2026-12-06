
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('health', () => {
    it('should return the TeamOS API health status', () => {
      const response = appController.getHealth();

      expect(response).toMatchObject({
        status: 'ok',
        application: 'TeamOS API',
        version: '1.0.0',
      });

      expect(new Date(response.timestamp).toISOString()).toBe(
        response.timestamp,
      );
    });
  });
});
