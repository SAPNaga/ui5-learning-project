namespace my.tickets;

entity Tickets {
  key ID       : UUID;
      title    : String(100);
      status   : String(20);
      priority : String(10);
}