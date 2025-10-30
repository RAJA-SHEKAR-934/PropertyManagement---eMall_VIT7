package com.emall.modules.complaint.controller;

import com.emall.common.api.ApiResponse;
import com.emall.common.paging.PagedResponse;
import com.emall.modules.complaint.dto.ComplaintResponse;
import com.emall.modules.complaint.dto.CreateComplaintRequest;
import com.emall.modules.complaint.dto.UpdateComplaintRequest;
import com.emall.modules.complaint.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping
    public ResponseEntity<PagedResponse<ComplaintResponse>> getAllComplaints(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        Page<ComplaintResponse> complaintsPage = complaintService.getAllComplaints(pageable);

        PagedResponse<ComplaintResponse> response = new PagedResponse<>(
            complaintsPage.getContent(),
            complaintsPage.getTotalElements(),
            complaintsPage.getNumber(),
            complaintsPage.getSize()
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<ComplaintResponse>>> getAllComplaintsWithoutPagination() {
        List<ComplaintResponse> complaints = complaintService.getAllComplaints();
        return ResponseEntity.ok(ApiResponse.ok(complaints));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ComplaintResponse>> getComplaintById(@PathVariable Long id) {
        ComplaintResponse complaint = complaintService.getComplaintById(id);
        return ResponseEntity.ok(ApiResponse.ok(complaint));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF', 'SPACE_OWNER')")
    public ResponseEntity<ApiResponse<ComplaintResponse>> createComplaint(
        @Valid @RequestBody CreateComplaintRequest request
    ) {
        ComplaintResponse complaint = complaintService.createComplaint(request);
        return ResponseEntity.ok(ApiResponse.ok(complaint, "Complaint submitted successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF')")
    public ResponseEntity<ApiResponse<ComplaintResponse>> updateComplaint(
        @PathVariable Long id,
        @Valid @RequestBody UpdateComplaintRequest request
    ) {
        ComplaintResponse complaint = complaintService.updateComplaint(id, request);
        return ResponseEntity.ok(ApiResponse.ok(complaint, "Complaint updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteComplaint(@PathVariable Long id) {
        complaintService.deleteComplaint(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Complaint deleted successfully"));
    }
}
