package com.emall.modules.user.service;

import com.emall.common.exception.NotFoundException;
import com.emall.common.paging.PagedResponse;
import com.emall.modules.org.entity.Organization;
import com.emall.modules.org.repository.OrganizationRepository;
import com.emall.modules.user.dto.CreateUserRequest;
import com.emall.modules.user.dto.UserResponse;
import com.emall.modules.user.entity.Role;
import com.emall.modules.user.entity.User;
import com.emall.modules.user.repository.RoleRepository;
import com.emall.modules.user.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final OrganizationRepository organizationRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       RoleRepository roleRepository,
                       OrganizationRepository organizationRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.organizationRepository = organizationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse createUser(CreateUserRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email already in use");
        }
        User user = new User();
        user.setFirstName(request.firstName());
        user.setLastName(request.lastName());
        user.setEmail(request.email().toLowerCase());
        user.setPhoneNumber(request.phoneNumber());
        String rawPassword = request.password();
        if (rawPassword == null || rawPassword.isBlank()) {
            rawPassword = generateTemporaryPassword();
        }
        user.setPasswordHash(passwordEncoder.encode(rawPassword));
        if (request.organizationId() != null) {
            Organization organization = organizationRepository.findById(request.organizationId())
                .orElseThrow(() -> new NotFoundException("Organization not found"));
            user.setOrganization(organization);
        }
        assignRoles(user, request.roles());
        User saved = userRepository.save(user);
        return mapToResponse(saved);
    }

    public UserResponse getUser(Long id) {
        return mapToResponse(userRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("User not found")));
    }

    public PagedResponse<UserResponse> getUsers(Pageable pageable) {
        Page<User> page = userRepository.findAll(pageable);
        List<UserResponse> content = page.getContent().stream()
            .map(this::mapToResponse)
            .toList();
        return new PagedResponse<>(content, page.getTotalElements(), page.getNumber(), page.getSize());
    }

    public UserResponse mapToResponse(User user) {
        Organization organization = user.getOrganization();
        Set<Role.Code> roles = user.getUserRoles().stream()
            .map(link -> link.getRole().getCode())
            .collect(Collectors.toSet());
        return new UserResponse(
            user.getId(),
            user.getFirstName(),
            user.getLastName(),
            user.getEmail(),
            user.getPhoneNumber(),
            user.getStatus(),
            roles,
            organization != null ? organization.getId() : null,
            organization != null ? organization.getName() : null
        );
    }

    public UserResponse updatePassword(User user, String rawPassword) {
        user.setPasswordHash(passwordEncoder.encode(rawPassword));
        return mapToResponse(userRepository.save(user));
    }

    public User getByEmail(String email) {
        return userRepository.findByEmailWithRoles(email.toLowerCase())
            .orElseThrow(() -> new NotFoundException("User not found"));
    }

    private void assignRoles(User user, Set<Role.Code> roleCodes) {
        user.getUserRoles().clear();
        List<Role> roles = roleRepository.findByCodeIn(roleCodes);
        if (roles.size() != roleCodes.size()) {
            throw new NotFoundException("One or more roles are invalid");
        }
        roles.forEach(user::addRole);
    }

    private String generateTemporaryPassword() {
        return "ChangeMe@123";
    }
}
