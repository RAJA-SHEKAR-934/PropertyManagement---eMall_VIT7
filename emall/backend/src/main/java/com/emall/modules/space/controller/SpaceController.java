package com.emall.modules.space.controller;

import com.emall.common.api.ApiResponse;
import com.emall.common.paging.PagedResponse;
import com.emall.modules.space.dto.BusinessSpaceResponse;
import com.emall.modules.space.dto.CreateBusinessSpaceRequest;
import com.emall.modules.space.dto.SpaceTypeResponse;
import com.emall.modules.space.dto.UpdateBusinessSpaceRequest;
import com.emall.modules.space.service.SpaceService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/spaces")
public class SpaceController {

    private final SpaceService spaceService;

    public SpaceController(SpaceService spaceService) {
        this.spaceService = spaceService;
    }

    // Space Types Endpoints
    @GetMapping("/types")
    public ResponseEntity<ApiResponse<List<SpaceTypeResponse>>> getAllSpaceTypes() {
        List<SpaceTypeResponse> types = spaceService.getAllSpaceTypes();
        return ResponseEntity.ok(ApiResponse.ok(types));
    }

    @GetMapping("/types/{id}")
    public ResponseEntity<ApiResponse<SpaceTypeResponse>> getSpaceTypeById(@PathVariable Long id) {
        SpaceTypeResponse type = spaceService.getSpaceTypeById(id);
        return ResponseEntity.ok(ApiResponse.ok(type));
    }

    // Business Spaces Endpoints
    @GetMapping
    public ResponseEntity<PagedResponse<BusinessSpaceResponse>> getAllSpaces(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        Page<BusinessSpaceResponse> spacesPage = spaceService.getAllSpaces(pageable);

        PagedResponse<BusinessSpaceResponse> response = new PagedResponse<>(
            spacesPage.getContent(),
            spacesPage.getTotalElements(),
            spacesPage.getNumber(),
            spacesPage.getSize()
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<BusinessSpaceResponse>>> getAllSpacesWithoutPagination() {
        List<BusinessSpaceResponse> spaces = spaceService.getAllSpaces();
        return ResponseEntity.ok(ApiResponse.ok(spaces));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BusinessSpaceResponse>> getSpaceById(@PathVariable Long id) {
        BusinessSpaceResponse space = spaceService.getSpaceById(id);
        return ResponseEntity.ok(ApiResponse.ok(space));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF')")
    public ResponseEntity<ApiResponse<BusinessSpaceResponse>> createSpace(
        @Valid @RequestBody CreateBusinessSpaceRequest request
    ) {
        BusinessSpaceResponse space = spaceService.createSpace(request);
        return ResponseEntity.ok(ApiResponse.ok(space, "Space created successfully"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF')")
    public ResponseEntity<ApiResponse<BusinessSpaceResponse>> updateSpace(
        @PathVariable Long id,
        @Valid @RequestBody UpdateBusinessSpaceRequest request
    ) {
        BusinessSpaceResponse space = spaceService.updateSpace(id, request);
        return ResponseEntity.ok(ApiResponse.ok(space, "Space updated successfully"));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteSpace(@PathVariable Long id) {
        spaceService.deleteSpace(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Space deleted successfully"));
    }
}
