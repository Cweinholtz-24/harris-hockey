import { BookingRegistration, InquirySubmission, ScheduleSlot } from '../types';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

async function call<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, 'No connection to the website.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    throw new ApiError(response.status, data?.error || 'Something went wrong on our side.');
  }
  return data as T;
}

/** One id per filled-in form: sending the same form twice then counts once. */
export const newRequestId = (): string => crypto.randomUUID();

export type SlotFields = Omit<ScheduleSlot, 'id' | 'registrations' | 'bookedCount'>;

export type BookingRequest = Omit<BookingRegistration, 'id' | 'slotId' | 'price' | 'createdAt'> & {
  waiverAccepted: boolean;
};

export type BookingReceipt = {
  id: string;
  programTitle: string;
  date: string;
  time: string;
  location: string;
  playerName: string;
  price: number;
  bookedCount: number;
};

export type InquiryRequest = Omit<InquirySubmission, 'id' | 'createdAt' | 'status'>;

export type AdminData = { slots: ScheduleSlot[]; inquiries: InquirySubmission[] };

const withId = (path: string, id: string) => `${path}?id=${encodeURIComponent(id)}`;

export const api = {
  schedule: () => call<{ slots: Omit<ScheduleSlot, 'registrations'>[] }>('/api/schedule'),
  book: (requestId: string, slotId: string, booking: BookingRequest) =>
    call<{ booking: BookingReceipt }>('/api/bookings', 'POST', { requestId, slotId, ...booking }),
  inquire: (requestId: string, inquiry: InquiryRequest) =>
    call<{ ok: true }>('/api/inquiries', 'POST', { requestId, ...inquiry }),

  isSignedIn: () => call<{ signedIn: boolean }>('/api/admin/session'),
  signIn: (passcode: string) => call('/api/admin/session', 'POST', { passcode }),
  signOut: () => call('/api/admin/session', 'DELETE'),

  adminData: () => call<AdminData>('/api/admin/data'),
  addSlots: (slots: SlotFields[]) => call<AdminData>('/api/admin/slots', 'POST', { slots }),
  updateSlot: (slot: SlotFields & { id: string }) => call<AdminData>('/api/admin/slots', 'PUT', slot),
  deleteSlot: (id: string) => call<AdminData>(withId('/api/admin/slots', id), 'DELETE'),
  deleteBooking: (id: string) => call<AdminData>(withId('/api/admin/bookings', id), 'DELETE'),
  setInquiryStatus: (id: string, status: InquirySubmission['status']) =>
    call<AdminData>('/api/admin/inquiries', 'PATCH', { id, status }),
  deleteInquiry: (id: string) => call<AdminData>(withId('/api/admin/inquiries', id), 'DELETE'),
};
