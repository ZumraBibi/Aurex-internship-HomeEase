
1. **Problem Statement & User Roles (Task 1.1)**

**Problem Statement:** Finding reliable, punctual, and verified professionals for household tasks like plumbing, electrical work, and cleaning is often difficult. HomeEase is a full-stack web platform that connects customers with verified service providers through a streamlined booking workflow.
**Customer:**Browses available home services, selects a preferred date and time slot, books a service, and tracks booking statuses.
**Service Provider (Worker):** Views assigned jobs on their dashboard and updates the job status to "Completed" once the task is finished.
**Admin:**Manages the entire platform, adds or updates services, reviews incoming bookings, and assigns jobs to available Service Providers.


2. Database Schemas & Relationships (Task 1.2)

MongoDB database will consist of three core collections (models):
Users table consists of	name, email, password, phone, address, and role.Role is restricted to 'customer', 'provider', or 'admin'. Passwords must be hashed using bcrypt.
Services table consists of 	title, description, category, price, image, isAvailable.Managed exclusively by the Admin (e.g., AC Repair, Plumbing, Deep Cleaning).
Bookings table consists of	customerId, serviceId, providerId, bookingDate, timeSlot, address, status, totalPrice.customerId and providerId reference the Users collection. serviceId references the Services collection. status values: 'Pending', 'Assigned', 'Completed', 'Cancelled'.


3. Full REST API Endpoints Specification (Task 1.3)

Here is the complete list of backend endpoints:
**Authentication APIs**
POST /api/auth/register - Register a new account (Customer or Provider).
POST /api/auth/login - Authenticate user credentials and return a JWT token.
GET /api/auth/profile - Retrieve the logged-in user's profile details.
**Services APIs**
GET /api/services - Fetch all available services (Public access).
POST /api/services - Create a new service (Admin only).
PUT /api/services/:id - Update service pricing or details (Admin only).
DELETE /api/services/:id - Remove a service (Admin only).
**Bookings APIs (Core Business Logic)**
POST /api/bookings - Create a new service booking (Customer only).
GET /api/bookings/my-bookings - View personal booking history (Customer only).
GET /api/bookings/provider-jobs - View jobs assigned to the logged-in worker (Provider only).
GET /api/bookings/all - View all platform bookings (Admin only).
PUT /api/bookings/:id/assign - Assign a pending booking to a Service Provider (Admin only).
PUT /api/bookings/:id/status - Update job status to 'Completed' or 'Cancelled' (Provider or Admin).
