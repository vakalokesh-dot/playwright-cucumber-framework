import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { readFileSync } from 'fs';
import path from 'path';
import { BookingApi, Booking } from '../../../Executors/API/BookingApi.js';
import type { CustomWorld } from '../../../Utilities/Hooks/ScenarioContext.js';

const read = (file: string) => JSON.parse(readFileSync(path.join(process.cwd(), file), 'utf-8'));
const settings = read('Settings.json');
const bookings: Record<string, Booking> = read('Bookings.json');

function bookingData(id: string): Booking {
  const data = bookings[id];
  if (!data) throw new Error(`No booking data found for ID: ${id}`);
  return data;
}

Given('a booking is created with data {string}', async function (this: any, dataId: string) {
  this.response = await new BookingApi(this.api).create(bookingData(dataId));
  expect(this.response.ok()).toBeTruthy();
  this.scenarioContext.set('bookingId', (await this.response.json()).bookingid);
});

Given('an auth token is generated', async function (this: any) {
  const { username, password } = settings.testData.apiUser;
  this.token = await new BookingApi(this.api).getToken(username, password);
});

When('the booking is updated with data {string}', async function (this: any, dataId: string) {
  this.response = await new BookingApi(this.api).update(this.scenarioContext.get('bookingId'), bookingData(dataId), this.token);
});

When('the booking is deleted', async function (this: any) {
  this.response = await new BookingApi(this.api).delete(this.scenarioContext.get('bookingId'), this.token);
});

When('the booking is deleted without a token', async function (this: any) {
  this.response = await new BookingApi(this.api).delete(this.scenarioContext.get('bookingId'));
});

When('booking {int} is requested', async function (this: any, id: number) {
  this.response = await new BookingApi(this.api).get(id);
});

Then('the response status should be {int}', async function (this: any, status: number) {
  expect(this.response.status()).toBe(status);
});

Then('the saved booking should match data {string}', async function (this: any, dataId: string) {
    const id = this.scenarioContext.get('bookingId');
  const response = await new BookingApi(this.api).get(id);
  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject(bookingData(dataId));
});

Then('the booking should no longer exist', async function (this: any) {
  const id = this.scenarioContext.get('bookingId');
  const response = await new BookingApi(this.api).get(id);
  expect(response.status()).toBe(404);
});