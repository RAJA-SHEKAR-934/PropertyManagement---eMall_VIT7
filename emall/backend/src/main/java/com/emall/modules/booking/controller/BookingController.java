package com.emall.modules.booking.controller;

import com.emall.common.api.ApiResponse;
import com.emall.common.paging.PagedResponse;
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
            bookingsPage.getTotalElements(),
            bookingsPage.getNumber(),
            bookingsPage.getSize()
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
