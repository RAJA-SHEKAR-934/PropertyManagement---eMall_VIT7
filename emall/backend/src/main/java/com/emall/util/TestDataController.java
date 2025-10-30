package com.emall.util;

import com.emall.common.api.ApiResponse;
import com.emall.modules.booking.service.BookingService;
import com.emall.modules.space.service.SpaceService;
import com.emall.modules.org.service.OrgService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestDataController {

    private final BookingService bookingService;
    private final SpaceService spaceService;
    private final OrgService orgService;

    public TestDataController(BookingService bookingService, 
                             SpaceService spaceService,
                             OrgService orgService) {
        this.bookingService = bookingService;
        this.spaceService = spaceService;
        this.orgService = orgService;
    }

    @GetMapping("/bookings")
    public ApiResponse<?> testBookings() {
        try {
            var bookings = bookingService.getAllBookings();
            return ApiResponse.ok(bookings, "Bookings retrieved successfully. Count: " + bookings.size());
        } catch (Exception e) {
            return ApiResponse.error("Error retrieving bookings: " + e.getMessage());
        }
    }

    @GetMapping("/spaces")
    public ApiResponse<?> testSpaces() {
        try {
            var spaces = spaceService.getAllSpaces();
            return ApiResponse.ok(spaces, "Spaces retrieved successfully. Count: " + spaces.size());
        } catch (Exception e) {
            return ApiResponse.error("Error retrieving spaces: " + e.getMessage());
        }
    }

    @GetMapping("/organizations")
    public ApiResponse<?> testOrganizations() {
        try {
            var orgs = orgService.listOrganizations();
            return ApiResponse.ok(orgs, "Organizations retrieved successfully. Count: " + orgs.size());
        } catch (Exception e) {
            return ApiResponse.error("Error retrieving organizations: " + e.getMessage());
        }
    }

    @GetMapping("/space-types")
    public ApiResponse<?> testSpaceTypes() {
        try {
            var spaceTypes = spaceService.getAllSpaceTypes();
            return ApiResponse.ok(spaceTypes, "Space types retrieved successfully. Count: " + spaceTypes.size());
        } catch (Exception e) {
            return ApiResponse.error("Error retrieving space types: " + e.getMessage());
        }
    }

    @GetMapping("/status")
    public ApiResponse<?> testStatus() {
        try {
            // This is a simple test to check system status
            return ApiResponse.ok("System test endpoint working", "All test endpoints accessible");
        } catch (Exception e) {
            return ApiResponse.error("Error in system test: " + e.getMessage());
        }
    }

    @GetMapping("/orgs-public")
    public ApiResponse<?> testOrganizationsPublic() {
        try {
            var orgs = orgService.listOrganizations();
            return ApiResponse.ok(orgs, "Organizations retrieved successfully (public). Count: " + orgs.size());
        } catch (Exception e) {
            return ApiResponse.error("Error retrieving organizations (public): " + e.getMessage());
        }
    }
}