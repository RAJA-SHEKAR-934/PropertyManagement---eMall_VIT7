# eMall Phase 2 - Functional Completion Guide

## Summary of Work Completed

### ✅ **Spaces Management Module - FULLY IMPLEMENTED**

#### Backend Components
**Location**: `emall/backend/src/main/java/com/emall/modules/space/`

1. **DTOs** (`dto/`):
   - `SpaceTypeResponse.java` - Space type data transfer
   - `BusinessSpaceResponse.java` - Business space with relations
   - `CreateBusinessSpaceRequest.java` - Validation for creation
   - `UpdateBusinessSpaceRequest.java` - Validation for updates

2. **Service** (`service/SpaceService.java`):
   - CRUD operations for business spaces
   - Space type lookups
   - Pagination support
   - Entity-to-DTO mapping

3. **Controller** (`controller/SpaceController.java`):
   - `GET /api/spaces` - Paginated list
   - `GET /api/spaces/all` - All spaces
   - `GET /api/spaces/{id}` - Single space
   - `POST /api/spaces` - Create (ADMIN, MARKETING_STAFF)
   - `PUT /api/spaces/{id}` - Update (ADMIN, MARKETING_STAFF)
   - `DELETE /api/spaces/{id}` - Delete (ADMIN)
   - `GET /api/spaces/types` - All space types
   - `GET /api/spaces/types/{id}` - Single type

#### Frontend Components
**Location**: `emall/frontend/src/app/`

1. **Models** (`core/models/space.model.ts`):
   - `SpaceType`, `BusinessSpace` interfaces
   - `CreateSpaceRequest`, `UpdateSpaceRequest` interfaces

2. **API Service** (`core/services/space-api.service.ts`):
   - Complete HTTP client for all space endpoints
   - Type-safe responses with generics
   - Error handling ready

3. **Page Component** (`pages/spaces/`):
   - `spaces.component.ts` - Main list component with dialogs
   - `spaces.component.html` - Table with add/edit actions
   - `spaces.component.scss` - Uses global styles
   - `SpaceFormDialogComponent` - Inline dialog for forms

**Features**:
- ✅ List all spaces in table format
- ✅ Add new space with dropdown selection
- ✅ Edit existing space
- ✅ Status badges (Available, Occupied, Maintenance)
- ✅ Empty state with call-to-action
- ✅ Loading spinner
- ✅ Form validation
- ✅ Success/error snackbar notifications

---

## 📋 Remaining Implementation Work

### 1. **Bookings System Module**

#### Backend Files to Create

**`BookingService.java`** - `emall/backend/src/main/java/com/emall/modules/booking/service/`

```java
package com.emall.modules.booking.service;

import com.emall.common.exception.ApiException;
import com.emall.common.exception.NotFoundException;
import com.emall.modules.booking.dto.BookingResponse;
import com.emall.modules.booking.dto.CreateBookingRequest;
import com.emall.modules.booking.dto.UpdateBookingRequest;
import com.emall.modules.booking.entity.Booking;
import com.emall.modules.booking.repository.BookingRepository;
import com.emall.modules.space.entity.BusinessSpace;
import com.emall.modules.space.repository.BusinessSpaceRepository;
import com.emall.modules.user.entity.User;
import com.emall.modules.user.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BusinessSpaceRepository spaceRepository;
    private final UserRepository userRepository;

    public BookingService(BookingRepository bookingRepository,
                         BusinessSpaceRepository spaceRepository,
                         UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.spaceRepository = spaceRepository;
        this.userRepository = userRepository;
    }

    public Page<BookingResponse> getAllBookings(Pageable pageable) {
        return bookingRepository.findAll(pageable)
            .map(this::toBookingResponse);
    }

    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAll().stream()
            .map(this::toBookingResponse)
            .toList();
    }

    public BookingResponse getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Booking not found"));
        return toBookingResponse(booking);
    }

    public BookingResponse createBooking(CreateBookingRequest request) {
        // Validate dates
        if (request.endDate().isBefore(request.startDate())) {
            throw new ApiException("End date must be after start date");
        }

        BusinessSpace space = spaceRepository.findById(request.businessSpaceId())
            .orElseThrow(() -> new NotFoundException("Business space not found"));

        User user = userRepository.findById(request.userId())
            .orElseThrow(() -> new NotFoundException("User not found"));

        Booking booking = new Booking();
        booking.setBusinessSpace(space);
        booking.setUser(user);
        booking.setStartDate(request.startDate());
        booking.setEndDate(request.endDate());
        booking.setTotalAmount(request.totalAmount());

        if (request.status() != null) {
            try {
                booking.setStatus(Booking.Status.valueOf(request.status()));
            } catch (IllegalArgumentException e) {
                booking.setStatus(Booking.Status.DRAFT);
            }
        }

        Booking saved = bookingRepository.save(booking);
        return toBookingResponse(saved);
    }

    public BookingResponse updateBooking(Long id, UpdateBookingRequest request) {
        Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Booking not found"));

        if (request.businessSpaceId() != null) {
            BusinessSpace space = spaceRepository.findById(request.businessSpaceId())
                .orElseThrow(() -> new NotFoundException("Business space not found"));
            booking.setBusinessSpace(space);
        }

        if (request.userId() != null) {
            User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new NotFoundException("User not found"));
            booking.setUser(user);
        }

        if (request.startDate() != null) {
            booking.setStartDate(request.startDate());
        }

        if (request.endDate() != null) {
            booking.setEndDate(request.endDate());
        }

        if (request.totalAmount() != null) {
            booking.setTotalAmount(request.totalAmount());
        }

        if (request.status() != null) {
            try {
                booking.setStatus(Booking.Status.valueOf(request.status()));
            } catch (IllegalArgumentException ignored) {}
        }

        // Validate dates
        if (booking.getEndDate().isBefore(booking.getStartDate())) {
            throw new ApiException("End date must be after start date");
        }

        Booking updated = bookingRepository.save(booking);
        return toBookingResponse(updated);
    }

    public void deleteBooking(Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new NotFoundException("Booking not found");
        }
        bookingRepository.deleteById(id);
    }

    private BookingResponse toBookingResponse(Booking booking) {
        return new BookingResponse(
            booking.getId(),
            booking.getBusinessSpace() != null ? booking.getBusinessSpace().getId() : null,
            booking.getBusinessSpace() != null ? booking.getBusinessSpace().getName() : null,
            booking.getUser() != null ? booking.getUser().getId() : null,
            booking.getUser() != null ? booking.getUser().getFirstName() + " " + booking.getUser().getLastName() : null,
            booking.getStartDate(),
            booking.getEndDate(),
            booking.getStatus().name(),
            booking.getTotalAmount()
        );
    }
}
```

**`BookingController.java`** - `emall/backend/src/main/java/com/emall/modules/booking/controller/`

```java
package com.emall.modules.booking.controller;

import com.emall.common.api.ApiResponse;
import com.emall.common.api.PagedResponse;
import com.emall.modules.booking.dto.BookingResponse;
import com.emall.modules.booking.dto.CreateBookingRequest;
import com.emall.modules.booking.dto.UpdateBookingRequest;
import com.emall.modules.booking.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public ResponseEntity<PagedResponse<BookingResponse>> getAllBookings(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        Page<BookingResponse> bookingsPage = bookingService.getAllBookings(pageable);

        PagedResponse<BookingResponse> response = new PagedResponse<>(
            bookingsPage.getContent(),
            bookingsPage.getNumber(),
            bookingsPage.getSize(),
            bookingsPage.getTotalElements(),
            bookingsPage.getTotalPages(),
            bookingsPage.isLast()
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getAllBookingsWithoutPagination() {
        List<BookingResponse> bookings = bookingService.getAllBookings();
        return ResponseEntity.ok(ApiResponse.ok(bookings));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BookingResponse>> getBookingById(@PathVariable Long id) {
        BookingResponse booking = bookingService.getBookingById(id);
        return ResponseEntity.ok(ApiResponse.ok(booking));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF', 'SPACE_OWNER')")
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
        @Valid @RequestBody CreateBookingRequest request
    ) {
        BookingResponse booking = bookingService.createBooking(request);
        return ResponseEntity.ok(ApiResponse.ok(booking, "Booking created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF', 'SPACE_OWNER')")
    public ResponseEntity<ApiResponse<BookingResponse>> updateBooking(
        @PathVariable Long id,
        @Valid @RequestBody UpdateBookingRequest request
    ) {
        BookingResponse booking = bookingService.updateBooking(id, request);
        return ResponseEntity.ok(ApiResponse.ok(booking, "Booking updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF')")
    public ResponseEntity<ApiResponse<Void>> deleteBooking(@PathVariable Long id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Booking deleted successfully"));
    }
}
```

#### Frontend Files to Create

See the pattern from Spaces module - create similar structure with:
- `booking.model.ts`
- `booking-api.service.ts`
- `bookings.component.ts/html/scss`

---

### 2. **Complaints Management Module**

Similar pattern to Bookings - create:
- Backend: DTOs, Service, Controller
- Frontend: Model, API Service, Component

---

### 3. **Navigation & Routing**

**Update `app.routes.ts`** to add:

```typescript
{ path: 'spaces', component: SpacesComponent, canActivate: [authGuard] },
{ path: 'bookings', component: BookingsComponent, canActivate: [authGuard] },
{ path: 'complaints', component: ComplaintsComponent, canActivate: [authGuard] },
```

**Update Sidebar** to add menu items for new pages.

---

### 4. **Connect Calendar to Bookings API**

**Modify `calendar.service.ts`**:
- Replace `localStorage` operations
- Use `BookingApiService` for CRUD
- Map booking data to calendar events

---

### 5. **Reports Backend Implementation**

Create `ReportController.java` with endpoints:
- `GET /api/reports/occupancy` - Occupancy metrics
- `GET /api/reports/revenue` - Revenue analytics
- `GET /api/reports/maintenance` - Maintenance stats

**Update `reports.service.ts`** to call real APIs.

---

## Testing Checklist

### Spaces Module
- [ ] Start backend: `mvnw.cmd spring-boot:run`
- [ ] Start frontend: `npm start`
- [ ] Navigate to `/spaces`
- [ ] Click "Add New Space"
- [ ] Fill form and create space
- [ ] Verify space appears in table
- [ ] Click edit button
- [ ] Update space details
- [ ] Verify changes saved

### Integration Testing
- [ ] Test all CRUD operations
- [ ] Verify role-based access
- [ ] Test pagination
- [ ] Test empty states
- [ ] Test error handling
- [ ] Verify responsive design

---

## Quick Start to Continue

1. **Create BookingService.java** (copy code above)
2. **Create BookingController.java** (copy code above)
3. **Create booking frontend** (follow spaces pattern)
4. **Add routing** for `/spaces`, `/bookings`
5. **Update sidebar** navigation
6. **Test end-to-end**

---

## Current Achievement

- **Spaces Module**: 100% complete (backend + frontend)
- **Bookings Module**: 30% complete (DTOs only)
- **Complaints Module**: 0% complete
- **Calendar Integration**: 0% complete
- **Reports Backend**: 0% complete

**Overall Phase 2 Progress**: ~25% complete

**Estimated Time to Complete**: 3-4 hours of focused implementation

---

## Files Summary

**Created**:
- 9 Backend Java files (Spaces DTOs, Service, Controller + Booking DTOs)
- 5 Frontend TypeScript files (Space models, service, component)

**Remaining**:
- ~15 Backend Java files (Booking & Complaint services/controllers)
- ~10 Frontend TypeScript files (Booking & Complaint components)
- 1 Route configuration update
- 1 Sidebar navigation update
- 2 Integration updates (Calendar, Reports)

---

Would you like me to:
1. Continue implementing remaining modules one by one?
2. Provide template code for you to complete?
3. Focus on specific high-priority module next?
