package com.emall.modules.org.controller;

import com.emall.common.api.ApiResponse;
import com.emall.modules.org.dto.OrganizationRequest;
import com.emall.modules.org.dto.OrganizationResponse;
import com.emall.modules.org.service.OrgService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/orgs")
public class OrgController {

    private final OrgService orgService;

    public OrgController(OrgService orgService) {
        this.orgService = orgService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MARKETING_STAFF', 'SPACE_OWNER')")
    public ResponseEntity<ApiResponse<List<OrganizationResponse>>> listOrganizations() {
        return ResponseEntity.ok(ApiResponse.ok(orgService.listOrganizations()));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<OrganizationResponse>> createOrganization(
            @Valid @RequestBody OrganizationRequest request) {
        OrganizationResponse response = orgService.createOrganization(request);
        return ResponseEntity.ok(ApiResponse.ok(response, "Organization created"));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<OrganizationResponse>> updateOrganization(
            @PathVariable Long id,
            @Valid @RequestBody OrganizationRequest request) {
        OrganizationResponse response = orgService.updateOrganization(id, request);
        return ResponseEntity.ok(ApiResponse.ok(response, "Organization updated"));
    }
}
