import { APIRequestContext, APIResponse } from 'playwright';

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
};

export class BookingApi {
  constructor(private request: APIRequestContext) {}

  async getToken(username: string, password: string): Promise<string> {
    const response = await this.request.post('/auth', { data: { username, password } });
    const body = await response.json();
    if (!body.token) throw new Error(`Auth failed: ${JSON.stringify(body)}`);
    return body.token;
  }

  create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`, { headers: { Accept: 'application/json' } });
  }

  update(id: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: { Accept: 'application/json', Cookie: `token=${token}` },
    });
  }

  delete(id: number, token?: string): Promise<APIResponse> {
    const headers: Record<string, string> = token ? { Cookie: `token=${token}` } : {};
    return this.request.delete(`/booking/${id}`, { headers });
  }
}