import { Injectable, Logger } from '@nestjs/common';
import { EmailService } from './email.service';

@Injectable()
export class NotificationsServiceService {
  private readonly logger = new Logger(NotificationsServiceService.name);

  constructor(private readonly emailService: EmailService) {}

  async sendWelcomeEmail(data: {
    userId: string;
    email: string;
    name: string;
  }) {
    this.logger.log(`Sending welcome email to ${data.name}`);

    const html = `
    <h1>Welcome to Eventflow, ${data.name}!</h1>
    <p>Your account has been created successfully.</p>
    <p>You can now:</p>
    <ul>
      <li>Browse and discover events</li>
      <li>Purchase tickets</li>
      <li>Create your own event</li>
    </ul>
    <p>Happy Eventing!</p>
    `;

    try {
      await this.emailService.sendEmail(
        data.email,
        'Welcome to Eventflow!',
        html,
      );
      this.logger.log(`Welcome email sent successfully to ${data.email}`);
    } catch (error) {
      this.logger.error(
        `Failed to send welcome email to ${data.email}: ${error}`,
      );
      throw error;
    }
  }

  async sendTicketPurchaseEmail(data: {
    userId: string;
    email: string;
    ticketCode: string;
    eventTitle: string;
    quantity: number;
    totalPrice: number;
  }) {
    this.logger.log(`Sending ticket confirmation to ${data.email}`);

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9f9f9; padding: 20px;">
      
      <!-- Header -->
      <div style="background-color: #4F46E5; padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px;">🎟️ Ticket Confirmed!</h1>
        <p style="color: #c7d2fe; margin: 8px 0 0;">Thank you for your purchase</p>
      </div>

      <!-- Body -->
      <div style="background-color: #ffffff; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        
        <p style="color: #374151; font-size: 16px;">Hi there,</p>
        <p style="color: #374151; font-size: 16px;">
          Your ticket for <strong>${data.eventTitle}</strong> has been confirmed. Here are your booking details:
        </p>

        <!-- Ticket Details Card -->
        <div style="background-color: #F3F4F6; border-left: 4px solid #4F46E5; border-radius: 6px; padding: 20px; margin: 24px 0;">
          <h2 style="color: #1F2937; font-size: 18px; margin: 0 0 16px;">Booking Details</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Event</td>
              <td style="padding: 8px 0; color: #1F2937; font-weight: bold; font-size: 14px;">${data.eventTitle}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Ticket Code</td>
              <td style="padding: 8px 0; color: #4F46E5; font-weight: bold; font-size: 14px; letter-spacing: 2px;">${data.ticketCode}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6B7280; font-size: 14px;">Quantity</td>
              <td style="padding: 8px 0; color: #1F2937; font-weight: bold; font-size: 14px;">${data.quantity} ticket${data.quantity > 1 ? 's' : ''}</td>
            </tr>
            <tr style="border-top: 1px solid #D1D5DB;">
              <td style="padding: 12px 0 0; color: #6B7280; font-size: 14px;">Total Paid</td>
              <td style="padding: 12px 0 0; color: #059669; font-weight: bold; font-size: 16px;">$${data.totalPrice.toFixed(2)}</td>
            </tr>
          </table>
        </div>

        <!-- Ticket Code Highlight -->
        <div style="text-align: center; background-color: #EEF2FF; border: 2px dashed #4F46E5; border-radius: 8px; padding: 20px; margin: 24px 0;">
          <p style="color: #6B7280; font-size: 12px; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 1px;">Your Ticket Code</p>
          <p style="color: #4F46E5; font-size: 28px; font-weight: bold; margin: 0; letter-spacing: 4px;">${data.ticketCode}</p>
          <p style="color: #9CA3AF; font-size: 12px; margin: 8px 0 0;">Present this code at the event entrance</p>
        </div>

        <p style="color: #6B7280; font-size: 14px; text-align: center;">
          If you have any questions, please contact our support team.
        </p>
      </div>

      <!-- Footer -->
      <div style="text-align: center; padding: 20px;">
        <p style="color: #9CA3AF; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} EventflowApp. All rights reserved.</p>
      </div>

    </div>
  `;

    try {
      await this.emailService.sendEmail(
        data.email,
        `Your Ticket for ${data.eventTitle} is Confirmed!`,
        html,
      );
      this.logger.log(`Ticket confirmation sent successfully to ${data.email}`);
    } catch (error) {
      this.logger.error(
        `Failed to send ticket confirmation to ${data.email}: ${error}`,
      );
      throw error;
    }
  }

  async sendTicketCanceledEmail(data: {
    ticketId: string;
    userId: string;
    email: string;
  }) {
    this.logger.log(`Sending cancellation notice to ${data.email}`);

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background-color: #DC2626; padding: 24px; border-radius: 8px 8px 0 0; text-align: center;">
        <h1 style="color: #fff; margin: 0;">❌ Ticket Cancelled</h1>
      </div>
      <div style="background: #fff; padding: 24px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <p style="color: #374151;">Your ticket <strong style="color: #DC2626;">#${data.ticketId}</strong> has been successfully cancelled.</p>
        <p style="color: #6B7280; font-size: 14px;">If you did not request this cancellation, please contact our support team immediately.</p>
        <p style="color: #9CA3AF; font-size: 12px; text-align: center; margin-top: 24px;">© ${new Date().getFullYear()} EventflowApp. All rights reserved.</p>
      </div>
    </div>
  `;

    try {
      await this.emailService.sendEmail(
        data.email,
        'Your Ticket Has Been Cancelled',
        html,
      );
      this.logger.log(`Cancellation email sent to ${data.email}`);
    } catch (error) {
      this.logger.error(
        `Failed to send cancellation email to ${data.email}: ${error}`,
      );
      throw error;
    }
  }

  async sendEventCancelledEmail(data: {
    eventId: string;
    eventTitle: string;
    organizerEmail: string;
  }) {
    this.logger.log(
      `Sending event cancellation notice to ${data.organizerEmail}`,
    );

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #fff; border-left: 4px solid #DC2626; border-radius: 6px;">
      <h2 style="color: #DC2626; margin: 0 0 12px;">❌ Event Cancelled</h2>
      <p style="color: #374151;">Your event <strong>${data.eventTitle}</strong> (ID: <code>${data.eventId}</code>) has been cancelled.</p>
      <p style="color: #6B7280; font-size: 13px;">If this was a mistake, please contact support immediately.</p>
      <p style="color: #9CA3AF; font-size: 11px; margin-top: 20px; text-align:center;">© ${new Date().getFullYear()} EventflowApp. All rights reserved.</p>
    </div>
  `;

    try {
      await this.emailService.sendEmail(
        data.organizerEmail,
        `Your Event "${data.eventTitle}" Has Been Cancelled`,
        html,
      );
      this.logger.log(
        `Event cancellation email sent to ${data.organizerEmail}`,
      );
    } catch (error) {
      this.logger.error(
        `Failed to send event cancellation email to ${data.organizerEmail}: ${error}`,
      );
      throw error;
    }
  }
}
