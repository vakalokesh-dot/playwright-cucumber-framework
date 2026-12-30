import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { APIRequestContext, APIResponse } from '@playwright/test';

// everything that can be shared between steps
type ContextData = {
  response: APIResponse;
  bookingId: number;
  token: string;
};

export class ScenarioContext {
  private data: Partial<ContextData> = {};

  set<K extends keyof ContextData>(key: K, value: ContextData[K]): void {
    this.data[key] = value;
  }

  get<K extends keyof ContextData>(key: K): ContextData[K] {
    const value = this.data[key];
    if (value === undefined) {
      throw new Error(`"${key}" has not been saved in this scenario`);
    }
    return value as ContextData[K];
  }
}

export class CustomWorld extends World {
  api!: APIRequestContext;
  scenarioContext = new ScenarioContext();
}

setWorldConstructor(CustomWorld);