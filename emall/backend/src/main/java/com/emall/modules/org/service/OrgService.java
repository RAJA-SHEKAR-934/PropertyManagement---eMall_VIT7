package com.emall.modules.org.service;

import com.emall.common.exception.ApiException;
import com.emall.common.exception.NotFoundException;
import com.emall.modules.org.dto.AddressRequest;
import com.emall.modules.org.dto.AddressResponse;
import com.emall.modules.org.dto.OrganizationRequest;
import com.emall.modules.org.dto.OrganizationResponse;
import com.emall.modules.org.entity.Address;
import com.emall.modules.org.entity.Organization;
import com.emall.modules.org.repository.OrganizationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class OrgService {

    private final OrganizationRepository organizationRepository;

    public OrgService(OrganizationRepository organizationRepository) {
        this.organizationRepository = organizationRepository;
    }

    public OrganizationResponse createOrganization(OrganizationRequest request) {
        if (organizationRepository.existsByCode(request.code())) {
            throw new ApiException("Organization code already exists");
        }
        Organization organization = new Organization();
        organization.setName(request.name());
        organization.setCode(request.code());
        organization.setDescription(request.description());
        organization.setContactEmail(request.contactEmail());
        organization.setContactPhone(request.contactPhone());
        organization.setWebsite(request.website());
        if (request.address() != null) {
            Address address = mapAddress(request.address());
            organization.setAddress(address);
        }
        Organization saved = organizationRepository.save(organization);
        return mapToResponse(saved);
    }

    public OrganizationResponse updateOrganization(Long id, OrganizationRequest request) {
        Organization organization = organizationRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Organization not found"));

        // Check if code is being changed and if new code already exists
        if (!organization.getCode().equals(request.code()) &&
            organizationRepository.existsByCode(request.code())) {
            throw new ApiException("Organization code already exists");
        }

        organization.setName(request.name());
        organization.setCode(request.code());
        organization.setDescription(request.description());
        organization.setContactEmail(request.contactEmail());
        organization.setContactPhone(request.contactPhone());
        organization.setWebsite(request.website());

        if (request.address() != null) {
            if (organization.getAddress() != null) {
                // Update existing address
                Address address = organization.getAddress();
                address.setLine1(request.address().line1());
                address.setLine2(request.address().line2());
                address.setCity(request.address().city());
                address.setState(request.address().state());
                address.setCountry(request.address().country());
                address.setPostalCode(request.address().postalCode());
            } else {
                // Create new address
                Address address = mapAddress(request.address());
                organization.setAddress(address);
            }
        } else {
            // Remove address if null
            organization.setAddress(null);
        }

        Organization saved = organizationRepository.save(organization);
        return mapToResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<OrganizationResponse> listOrganizations() {
        return organizationRepository.findAll().stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }

    private Address mapAddress(AddressRequest request) {
        Address address = new Address();
        address.setLine1(request.line1());
        address.setLine2(request.line2());
        address.setCity(request.city());
        address.setState(request.state());
        address.setCountry(request.country());
        address.setPostalCode(request.postalCode());
        return address;
    }

    private OrganizationResponse mapToResponse(Organization organization) {
        AddressResponse addressResponse = null;
        if (organization.getAddress() != null) {
            addressResponse = new AddressResponse(
                organization.getAddress().getId(),
                organization.getAddress().getLine1(),
                organization.getAddress().getLine2(),
                organization.getAddress().getCity(),
                organization.getAddress().getState(),
                organization.getAddress().getCountry(),
                organization.getAddress().getPostalCode()
            );
        }
        return new OrganizationResponse(
            organization.getId(),
            organization.getName(),
            organization.getCode(),
            organization.getDescription(),
            organization.getContactEmail(),
            organization.getContactPhone(),
            organization.getWebsite(),
            addressResponse
        );
    }
}
