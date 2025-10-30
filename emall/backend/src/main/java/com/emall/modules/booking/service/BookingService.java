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
