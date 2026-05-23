using my.tickets from '../db/schema';

service TicketService {
  entity Tickets as projection on tickets.Tickets;
}