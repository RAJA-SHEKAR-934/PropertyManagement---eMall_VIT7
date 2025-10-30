package com.emall.modules.complaint.service;

import com.emall.common.exception.NotFoundException;
import com.emall.modules.complaint.dto.ComplaintResponse;
import com.emall.modules.complaint.dto.CreateComplaintRequest;
import com.emall.modules.complaint.dto.UpdateComplaintRequest;
import com.emall.modules.complaint.entity.Complaint;
import com.emall.modules.complaint.repository.ComplaintRepository;
import com.emall.modules.org.entity.Organization;
import com.emall.modules.org.repository.OrganizationRepository;
import com.emall.modules.user.entity.User;
import com.emall.modules.user.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final OrganizationRepository organizationRepository;
    private final UserRepository userRepository;

    public ComplaintService(ComplaintRepository complaintRepository,
                          OrganizationRepository organizationRepository,
                          UserRepository userRepository) {
        this.complaintRepository = complaintRepository;
        this.organizationRepository = organizationRepository;
        this.userRepository = userRepository;
    }

    public Page<ComplaintResponse> getAllComplaints(Pageable pageable) {
        return complaintRepository.findAll(pageable)
            .map(this::toComplaintResponse);
    }

    public List<ComplaintResponse> getAllComplaints() {
        return complaintRepository.findAll().stream()
            .map(this::toComplaintResponse)
            .toList();
    }

    public ComplaintResponse getComplaintById(Long id) {
        Complaint complaint = complaintRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Complaint not found"));
        return toComplaintResponse(complaint);
    }

    public ComplaintResponse createComplaint(CreateComplaintRequest request) {
        Organization organization = organizationRepository.findById(request.organizationId())
            .orElseThrow(() -> new NotFoundException("Organization not found"));

        User reportedBy = userRepository.findById(request.reportedById())
            .orElseThrow(() -> new NotFoundException("User not found"));

        Complaint complaint = new Complaint();
        complaint.setOrganization(organization);
        complaint.setReportedBy(reportedBy);
        complaint.setTitle(request.title());
        complaint.setDescription(request.description());

        if (request.status() != null) {
            try {
                complaint.setStatus(Complaint.Status.valueOf(request.status()));
            } catch (IllegalArgumentException e) {
                complaint.setStatus(Complaint.Status.OPEN);
            }
        }

        Complaint saved = complaintRepository.save(complaint);
        return toComplaintResponse(saved);
    }

    public ComplaintResponse updateComplaint(Long id, UpdateComplaintRequest request) {
        Complaint complaint = complaintRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Complaint not found"));

        if (request.title() != null) {
            complaint.setTitle(request.title());
        }

        if (request.description() != null) {
            complaint.setDescription(request.description());
        }

        if (request.status() != null) {
            try {
                complaint.setStatus(Complaint.Status.valueOf(request.status()));
            } catch (IllegalArgumentException ignored) {}
        }

        Complaint updated = complaintRepository.save(complaint);
        return toComplaintResponse(updated);
    }

    public void deleteComplaint(Long id) {
        if (!complaintRepository.existsById(id)) {
            throw new NotFoundException("Complaint not found");
        }
        complaintRepository.deleteById(id);
    }

    private ComplaintResponse toComplaintResponse(Complaint complaint) {
        return new ComplaintResponse(
            complaint.getId(),
            complaint.getOrganization() != null ? complaint.getOrganization().getId() : null,
            complaint.getOrganization() != null ? complaint.getOrganization().getName() : null,
            complaint.getReportedBy() != null ? complaint.getReportedBy().getId() : null,
            complaint.getReportedBy() != null ? complaint.getReportedBy().getFirstName() + " " + complaint.getReportedBy().getLastName() : null,
            complaint.getTitle(),
            complaint.getDescription(),
            complaint.getStatus().name()
        );
    }
}
