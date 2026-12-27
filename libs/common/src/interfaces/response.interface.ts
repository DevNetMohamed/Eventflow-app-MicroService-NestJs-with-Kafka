export interface AuthResponce {
  accessToken: string;
}

export interface UserProfileResponce {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventResponce {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  capacity: number;
  price: number;
  status: string;
  organizerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TicketRespoce {
  id: string;
  ticketCode: string;
  eventId: string;
  userId: string;
  quantity: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}
