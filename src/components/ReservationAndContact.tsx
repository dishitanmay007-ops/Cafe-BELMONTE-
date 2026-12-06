import {useState} from 'react';
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {BUSINESS_INFO} from '../data/cafeData';
import {ContactMessage, ReservationEnquiry} from '../types/cafe';

const INITIAL_RESERVATION: ReservationEnquiry = {
  name: '',
  phone: '',
  date: '',
  time: '19:30',
  guests: '2 Guests',
  seating: 'Main Dining Room',
  notes: '',
};

const INITIAL_CONTACT: ContactMessage = {
  name: '',
  contactInfo: '',
  subject: 'General Enquiry',
  message: '',
};

export function ReservationAndContact() {
  const [reservation, setReservation] = useState<ReservationEnquiry>(INITIAL_RESERVATION);
  const [reservationError, setReservationError] = useState('');
  const [confirmedReservation, setConfirmedReservation] =
    useState<ReservationEnquiry | null>(null);

  const [contact, setContact] = useState<ContactMessage>(INITIAL_CONTACT);
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = reservation.phone.replace(/[^\d+]/g, '');
    if (!reservation.name.trim()) {
      setReservationError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setReservationError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!reservation.date) {
      setReservationError('Please select your preferred reservation date.');
      return;
    }

    setReservationError('');
    setConfirmedReservation(reservation);
    setReservation(INITIAL_RESERVATION);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name.trim() || !contact.contactInfo.trim() || !contact.message.trim()) {
      setContactError('Please complete your name, phone or email, and message.');
      return;
    }
    setContactError('');
    setContactSent(true);
    setContact(INITIAL_CONTACT);
  };

  const buildReservationWhatsAppUrl = (res: ReservationEnquiry) => {
    const text = `Hello Cafe Belmonte! I would like to confirm a table reservation enquiry:\nName: ${res.name}\nPhone: ${res.phone}\nDate: ${res.date}\nTime: ${res.time}\nGuests: ${res.guests}\nSeating: ${res.seating}${res.notes ? `\nNotes: ${res.notes}` : ''}`;
    return `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      {/* Table Reservation Enquiry Section */}
      <section
        id="reservation"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#EFE6D8]/55 border-b border-[#231710]/8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B68639] mb-2">
              Table Reservations · Block K, Kalkaji
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#231710] leading-[1.12] text-balance">
              Reserve your table at Cafe Belmonte
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5C493E] leading-relaxed">
              Planning an intimate brunch, coffee catch-up, or celebratory evening dinner? Share
              your preferred date and party size below, or reach our desk directly by phone or
              WhatsApp.
            </p>

            <div className="mt-8 pt-6 border-t border-[#231710]/10 space-y-4 text-sm text-[#3A271C]">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-[#B68639] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#231710]">Group &amp; Event Tables</p>
                  <p className="text-[#5C493E] mt-0.5">
                    For tables of 8 or more guests, mention seating preferences in the notes field.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B68639] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#231710]">Direct Reservation Desk</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-[#5C493E] hover:text-[#B68639] tabular-nums underline decoration-[#B68639]/40 underline-offset-4 transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#231710]/8">
            {confirmedReservation ? (
              <div className="py-6 space-y-5">
                <div className="flex items-center gap-3 text-[#231710]">
                  <CheckCircle2 className="w-6 h-6 text-[#B68639] shrink-0" aria-hidden="true" />
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                    Reservation Enquiry Received
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#5C493E] leading-relaxed">
                  Thank you, <span className="font-semibold text-[#231710]">{confirmedReservation.name}</span>.
                  Your table request for{' '}
                  <span className="font-semibold text-[#231710]">{confirmedReservation.guests}</span> on{' '}
                  <span className="font-semibold text-[#231710] tabular-nums">{confirmedReservation.date}</span> at{' '}
                  <span className="font-semibold text-[#231710] tabular-nums">{confirmedReservation.time}</span> has been noted.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildReservationWhatsAppUrl(confirmedReservation)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#231710] hover:bg-[#3A271C] text-[#FAF6EF] text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send Instant Confirmation via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setConfirmedReservation(null)}
                    className="px-5 py-3 rounded-full border border-[#231710]/20 text-sm font-medium text-[#3A271C] hover:bg-[#FAF6EF] transition-colors"
                  >
                    Make Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReservationSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={reservation.name}
                      onChange={(e) =>
                        setReservation((prev) => ({...prev, name: e.target.value}))
                      }
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={reservation.phone}
                      onChange={(e) =>
                        setReservation((prev) => ({...prev, phone: e.target.value}))
                      }
                      placeholder="e.g. 078382 87624"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      required
                      value={reservation.date}
                      onChange={(e) =>
                        setReservation((prev) => ({...prev, date: e.target.value}))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="res-time"
                      value={reservation.time}
                      onChange={(e) =>
                        setReservation((prev) => ({...prev, time: e.target.value}))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                    >
                      <option value="11:00">11:00 AM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="16:30">4:30 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:30">8:30 PM</option>
                      <option value="21:30">9:30 PM</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                    >
                      Party Size
                    </label>
                    <select
                      id="res-guests"
                      value={reservation.guests}
                      onChange={(e) =>
                        setReservation((prev) => ({...prev, guests: e.target.value}))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6 Guests</option>
                      <option>8+ Guests</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-seating"
                    className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                  >
                    Seating Preference
                  </label>
                  <select
                    id="res-seating"
                    value={reservation.seating}
                    onChange={(e) =>
                      setReservation((prev) => ({...prev, seating: e.target.value}))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                  >
                    <option>Main Dining Room</option>
                    <option>Window Table</option>
                    <option>Coffee Bar Lounge</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={2}
                    value={reservation.notes}
                    onChange={(e) =>
                      setReservation((prev) => ({...prev, notes: e.target.value}))
                    }
                    placeholder="Celebration notes, dietary requirements, or seating preferences"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                  />
                </div>

                {reservationError && (
                  <p role="alert" className="text-xs font-medium text-red-800">
                    {reservationError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#231710] hover:bg-[#3A271C] text-[#FAF6EF] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639]"
                >
                  <span>Submit Reservation Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact Us & Map Section */}
      <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B68639] mb-2">
              Visit &amp; Connect
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#231710] leading-tight text-balance">
              Contact Cafe Belmonte
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C493E] leading-relaxed">
              Find us in Block K, Kalkaji, New Delhi. Reach out by phone, message us directly on
              WhatsApp, or send us a note below.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Business Details + Clickable Phone/WhatsApp + Embedded Map */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="rounded-3xl bg-white border border-[#231710]/8 p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231710]">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#B68639] font-medium">
                    {BUSINESS_INFO.category}
                  </p>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-[#3A271C]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#B68639] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#231710]">Address</p>
                      <p className="text-[#5C493E]">{BUSINESS_INFO.addressLine}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#B68639] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#231710]">Phone</p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-[#5C493E] hover:text-[#B68639] tabular-nums transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#231710] hover:bg-[#3A271C] text-[#FAF6EF] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639]"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D4AA63] hover:bg-[#C69749] text-[#231710] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#231710]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>

              {/* Embedded Google Maps Location */}
              <div className="rounded-3xl overflow-hidden bg-white border border-[#231710]/8 flex-1 flex flex-col min-h-[290px]">
                <div className="relative flex-1 min-h-[240px] bg-[#EFE6D8]">
                  <iframe
                    title="Cafe Belmonte Location - Block K, Kalkaji, New Delhi"
                    src={BUSINESS_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full min-h-[240px] border-0"
                  />
                </div>
                <div className="px-5 py-3.5 bg-[#FAF6EF] border-t border-[#231710]/8 flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm text-[#3A271C] truncate">
                    Block K, Kalkaji, New Delhi 110019
                  </span>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#B68639] hover:text-[#231710] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#231710]/8 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231710]">
                  Send Us a Message
                </h3>
                <p className="mt-2 text-sm text-[#5C493E]">
                  Questions about private gatherings, dietary options, or feedback? Write to our
                  team anytime.
                </p>

                {contactSent ? (
                  <div className="mt-8 rounded-2xl bg-[#FAF6EF] border border-[#231710]/10 p-6 space-y-4">
                    <div className="flex items-center gap-3 text-[#231710]">
                      <CheckCircle2 className="w-6 h-6 text-[#B68639]" aria-hidden="true" />
                      <h4 className="font-serif text-2xl font-semibold">Message Sent</h4>
                    </div>
                    <p className="text-sm text-[#5C493E] leading-relaxed">
                      Thank you for reaching out to Cafe Belmonte. Our team in Kalkaji will respond
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSent(false)}
                      className="px-5 py-2.5 rounded-full bg-[#231710] text-[#FAF6EF] text-xs sm:text-sm font-medium hover:bg-[#3A271C] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contact.name}
                        onChange={(e) =>
                          setContact((prev) => ({...prev, name: e.target.value}))
                        }
                        placeholder="Full name"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                      >
                        Email or Phone Number
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        value={contact.contactInfo}
                        onChange={(e) =>
                          setContact((prev) => ({...prev, contactInfo: e.target.value}))
                        }
                        placeholder="Email address or phone number"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                      >
                        Subject
                      </label>
                      <select
                        id="contact-subject"
                        value={contact.subject}
                        onChange={(e) =>
                          setContact((prev) => ({...prev, subject: e.target.value}))
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                      >
                        <option>General Enquiry</option>
                        <option>Private Event / Celebration</option>
                        <option>Menu &amp; Dietary Question</option>
                        <option>Guest Feedback</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#3A271C] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={contact.message}
                        onChange={(e) =>
                          setContact((prev) => ({...prev, message: e.target.value}))
                        }
                        placeholder="How can we help you?"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EF] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7668] focus:outline-none focus:ring-2 focus:ring-[#B68639]"
                      />
                    </div>

                    {contactError && (
                      <p role="alert" className="text-xs font-medium text-red-800">
                        {contactError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#231710] hover:bg-[#3A271C] text-[#FAF6EF] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68639]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
