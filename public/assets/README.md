# Assets Folder Structure

This folder contains all media assets for the Rihlaty Sudan application.

## Folder Organization

```
public/assets/
├── buses/          # Bus images (exterior, interior, amenities)
├── companies/      # Company logos
└── users/          # User profile pictures
```

## Image Guidelines

### Bus Images (`/assets/buses/`)
- **Purpose**: Showcase buses to customers during booking
- **Recommended**: 3-5 images per bus
- **Types**:
  - Exterior view (front, side)
  - Interior seating
  - Amenities (USB ports, AC, WiFi, etc.)
- **Format**: JPG or PNG
- **Size**: Recommended 800x600px (4:3 ratio)
- **Naming**: `{busId}_exterior_1.jpg`, `{busId}_interior_1.jpg`

**Example Images:**
```
buses/
  ├── abc123_exterior_1.jpg    (Bus from outside)
  ├── abc123_exterior_2.jpg    (Bus from side)
  ├── abc123_interior_1.jpg    (Seats view)
  ├── abc123_interior_2.jpg    (Dashboard/driver area)
  └── abc123_amenities_1.jpg   (USB ports, AC, etc.)
```

### Company Logos (`/assets/companies/`)
- **Purpose**: Company branding
- **Format**: PNG (with transparency preferred) or JPG
- **Size**: 200x200px square
- **Naming**: `{companyId}_logo.png`

**Example:**
```
companies/
  ├── company1_logo.png
  ├── company2_logo.png
  └── company3_logo.png
```

### User Avatars (`/assets/users/`)
- **Purpose**: User profile pictures
- **Format**: JPG or PNG
- **Size**: 400x400px square
- **Naming**: `{userId}_avatar.jpg`

**Example:**
```
users/
  ├── user123_avatar.jpg
  ├── user456_avatar.jpg
  └── default_avatar.png  (fallback image)
```

## Database Integration

### Bus Images
The `Bus` model has an `images` field (array of strings) to store multiple image URLs:

```typescript
{
  id: "abc-123",
  plateNumber: "ABC-1234",
  images: [
    "/assets/buses/abc123_exterior_1.jpg",
    "/assets/buses/abc123_interior_1.jpg",
    "/assets/buses/abc123_amenities_1.jpg"
  ]
}
```

### User Avatars
The `User` model has an `avatar` field (string) for profile picture URL:

```typescript
{
  id: "user-123",
  name: "John Doe",
  avatar: "/assets/users/user123_avatar.jpg"
}
```

### Company Logos
The `Company` model has a `logoUrl` field (string):

```typescript
{
  id: "company-1",
  name: "Sudan Transport Co.",
  logoUrl: "/assets/companies/company1_logo.png"
}
```

## Using Images in the Application

### Trip Cards with Image Carousel
The `ImageCarousel` component automatically displays bus images with navigation:

```tsx
<ImageCarousel
  images={bus.images}
  alt={`حافلة ${company.name}`}
  className="w-full h-64"
/>
```

**Features:**
- ✅ Automatic slideshow
- ✅ Dot indicators showing current image
- ✅ Left/Right arrow navigation (visible on hover)
- ✅ Image counter (e.g., "2 / 5")
- ✅ Touch swipe support on mobile
- ✅ Fallback to placeholder if no images

### User Profile Pictures
```tsx
<img 
  src={user.avatar || '/assets/users/default_avatar.png'} 
  alt={user.name}
  className="w-12 h-12 rounded-full"
/>
```

### Company Logos
```tsx
<img 
  src={company.logoUrl || '/assets/companies/default_logo.png'} 
  alt={company.name}
  className="w-16 h-16"
/>
```

## Placeholder Images

If you don't have real images yet, the carousel uses placeholder images from Unsplash:
- Bus exterior: Professional bus photos
- Bus interior: Comfortable seating views
- Amenities: Modern bus features

## Image Upload (Future Feature)

For admin panel, you can add image upload functionality:
1. Use file input with multiple files
2. Upload to `/public/assets/buses/`
3. Store URLs in database
4. Display in carousel on trip cards

## Best Practices

1. **Compress images** before uploading (use TinyPNG or similar)
2. **Use descriptive filenames** for easy identification
3. **Keep aspect ratios consistent** for better carousel display
4. **Provide fallback images** for missing content
5. **Optimize for web** (max 200KB per image recommended)

## Example Usage in Admin Panel

When creating a new bus, admin can upload images:

```tsx
const handleBusImageUpload = (files: FileList) => {
  // Upload files to /public/assets/buses/
  // Return array of URLs
  const urls = uploadFiles(files, 'buses');
  
  // Save to database
  await adminAPI.createBus({
    ...busData,
    images: urls
  });
};
```

---

**Note:** All images in `/public/assets/` are publicly accessible via URL.
For example: `http://localhost:5173/assets/buses/abc123_exterior_1.jpg`
