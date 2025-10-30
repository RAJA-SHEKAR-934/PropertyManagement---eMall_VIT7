export interface Booking {
  id: number;
  businessSpaceId: number;
  businessSpaceName: string;
  userId: number;
  userName: string;
  startDate: string;
  endDate: string;
  status: 'DRAFT' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  totalAmount: number;
}

export interface CreateBookingRequest {
  businessSpaceId: number;
  userId: number;
  startDate: string;
  endDate: string;
  status?: string;
  totalAmount?: number;
}

export interface UpdateBookingRequest {
  businessSpaceId?: number;
  userId?: number;
  startDate?: string;
  endDate?: string;
  status?: string;
  totalAmount?: number;
}
