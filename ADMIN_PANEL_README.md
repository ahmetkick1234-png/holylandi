# Holidaylandia Admin Panel

An admin panel was implemented to manage tours for the Holidaylandia travel website.

## Features

- **Secure Login**: Password-protected admin access
- **Tour Management**: Add, edit, and delete tour packages
- **Data Storage**: Uses Netlify Blobs for persistent storage
- **Dynamic Loading**: Tours page automatically loads from the API

## Admin Access

**URL**: `/admin.html`

**Credentials**:
- Username: `holiland`
- Password: `holi21day21@`

## Tour Management

### Adding a New Tour
1. Log in to the admin panel
2. Click "Add New Tour"
3. Fill in the required fields:
   - Tour Name
   - Location
   - Category (Luxury, Comfort, Budget Friendly, Ultra Luxury / VIP)
   - Main Image URL
   - Additional Images (comma-separated URLs, optional)
   - Description
   - Amenities (comma-separated, optional)
4. Click "Save Tour"

### Editing a Tour
1. Click the "Edit" button on any tour card
2. Modify the fields as needed
3. Click "Save Tour"

### Deleting a Tour
1. Click the "Delete" button on any tour card
2. Confirm the deletion

## Technical Implementation

### Backend
- **Netlify Function**: `/netlify/functions/tours.mjs`
- **Storage**: Netlify Blobs (serverless data storage)
- **API Endpoints**:
  - `GET /api/tours` - List all tours
  - `GET /api/tours?id={id}` - Get specific tour
  - `POST /api/tours` - Create new tour
  - `PUT /api/tours` - Update existing tour
  - `DELETE /api/tours?id={id}` - Delete tour

### Frontend
- **Admin Panel**: `/admin.html`
- **Tours Page**: `/tours.html` (automatically loads tours from API)

### Dependencies
- `@netlify/blobs` - Netlify's serverless storage solution

## Deployment

The admin panel and API are automatically deployed with the site. No additional configuration is required.

## Security Notes

- Login credentials are client-side only (suitable for simple use cases)
- For production, consider implementing server-side authentication
- Session management uses browser sessionStorage
- API endpoints are public but data validation is performed

## Data Structure

Each tour contains:
```json
{
  "id": "unique-timestamp-id",
  "name": "Tour Name",
  "location": "Location",
  "category": "Luxury|Comfort|Budget Friendly|Ultra Luxury / VIP",
  "image": "https://example.com/main-image.jpg",
  "images": ["url1", "url2", "url3"],
  "description": "Tour description",
  "amenities": ["Amenity 1", "Amenity 2"],
  "createdAt": "ISO-8601 timestamp",
  "updatedAt": "ISO-8601 timestamp"
}
```

## Fallback Behavior

The tours page includes default/fallback tours that display if:
- The API is unavailable
- No tours have been added yet
- There's a network error

This ensures the website remains functional even without admin-managed content.
