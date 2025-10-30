package com.emall.modules.space.service;

import com.emall.common.exception.NotFoundException;
import com.emall.modules.org.entity.Organization;
import com.emall.modules.org.repository.OrganizationRepository;
import com.emall.modules.space.dto.BusinessSpaceResponse;
import com.emall.modules.space.dto.CreateBusinessSpaceRequest;
import com.emall.modules.space.dto.SpaceTypeResponse;
import com.emall.modules.space.dto.UpdateBusinessSpaceRequest;
import com.emall.modules.space.entity.BusinessSpace;
import com.emall.modules.space.entity.SpaceType;
import com.emall.modules.space.repository.BusinessSpaceRepository;
import com.emall.modules.space.repository.SpaceTypeRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class SpaceService {

    private final BusinessSpaceRepository businessSpaceRepository;
    private final SpaceTypeRepository spaceTypeRepository;
    private final OrganizationRepository organizationRepository;

    public SpaceService(BusinessSpaceRepository businessSpaceRepository,
                        SpaceTypeRepository spaceTypeRepository,
                        OrganizationRepository organizationRepository) {
        this.businessSpaceRepository = businessSpaceRepository;
        this.spaceTypeRepository = spaceTypeRepository;
        this.organizationRepository = organizationRepository;
    }

    // Space Types
    public List<SpaceTypeResponse> getAllSpaceTypes() {
        return spaceTypeRepository.findAll().stream()
            .map(this::toSpaceTypeResponse)
            .toList();
    }

    public SpaceTypeResponse getSpaceTypeById(Long id) {
        SpaceType spaceType = spaceTypeRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Space type not found"));
        return toSpaceTypeResponse(spaceType);
    }

    // Business Spaces
    public Page<BusinessSpaceResponse> getAllSpaces(Pageable pageable) {
        return businessSpaceRepository.findAll(pageable)
            .map(this::toBusinessSpaceResponse);
    }

    public List<BusinessSpaceResponse> getAllSpaces() {
        return businessSpaceRepository.findAll().stream()
            .map(this::toBusinessSpaceResponse)
            .toList();
    }

    public BusinessSpaceResponse getSpaceById(Long id) {
        BusinessSpace space = businessSpaceRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Business space not found"));
        return toBusinessSpaceResponse(space);
    }

    public BusinessSpaceResponse createSpace(CreateBusinessSpaceRequest request) {
        SpaceType spaceType = spaceTypeRepository.findById(request.spaceTypeId())
            .orElseThrow(() -> new NotFoundException("Space type not found"));

        Organization organization = organizationRepository.findById(request.organizationId())
            .orElseThrow(() -> new NotFoundException("Organization not found"));

        BusinessSpace space = new BusinessSpace();
        space.setName(request.name());
        space.setSpaceType(spaceType);
        space.setOrganization(organization);
        space.setFloorAreaSqft(request.floorAreaSqft());

        if (request.status() != null) {
            try {
                space.setStatus(BusinessSpace.Status.valueOf(request.status()));
            } catch (IllegalArgumentException e) {
                space.setStatus(BusinessSpace.Status.AVAILABLE);
            }
        }

        BusinessSpace saved = businessSpaceRepository.save(space);
        return toBusinessSpaceResponse(saved);
    }

    public BusinessSpaceResponse updateSpace(Long id, UpdateBusinessSpaceRequest request) {
        BusinessSpace space = businessSpaceRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Business space not found"));

        if (request.name() != null) {
            space.setName(request.name());
        }

        if (request.spaceTypeId() != null) {
            SpaceType spaceType = spaceTypeRepository.findById(request.spaceTypeId())
                .orElseThrow(() -> new NotFoundException("Space type not found"));
            space.setSpaceType(spaceType);
        }

        if (request.organizationId() != null) {
            Organization organization = organizationRepository.findById(request.organizationId())
                .orElseThrow(() -> new NotFoundException("Organization not found"));
            space.setOrganization(organization);
        }

        if (request.floorAreaSqft() != null) {
            space.setFloorAreaSqft(request.floorAreaSqft());
        }

        if (request.status() != null) {
            try {
                space.setStatus(BusinessSpace.Status.valueOf(request.status()));
            } catch (IllegalArgumentException ignored) {
                // Keep current status if invalid
            }
        }

        BusinessSpace updated = businessSpaceRepository.save(space);
        return toBusinessSpaceResponse(updated);
    }

    public void deleteSpace(Long id) {
        if (!businessSpaceRepository.existsById(id)) {
            throw new NotFoundException("Business space not found");
        }
        businessSpaceRepository.deleteById(id);
    }

    // Mappers
    private SpaceTypeResponse toSpaceTypeResponse(SpaceType spaceType) {
        return new SpaceTypeResponse(
            spaceType.getId(),
            spaceType.getName(),
            spaceType.getDescription()
        );
    }

    private BusinessSpaceResponse toBusinessSpaceResponse(BusinessSpace space) {
        return new BusinessSpaceResponse(
            space.getId(),
            space.getName(),
            space.getSpaceType() != null ? space.getSpaceType().getId() : null,
            space.getSpaceType() != null ? space.getSpaceType().getName() : null,
            space.getOrganization() != null ? space.getOrganization().getId() : null,
            space.getOrganization() != null ? space.getOrganization().getName() : null,
            space.getFloorAreaSqft(),
            space.getStatus().name()
        );
    }
}
