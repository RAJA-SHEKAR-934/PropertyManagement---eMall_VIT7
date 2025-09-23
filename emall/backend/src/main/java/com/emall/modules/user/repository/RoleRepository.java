package com.emall.modules.user.repository;

import com.emall.modules.user.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.Set;

public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByCode(Role.Code code);

    List<Role> findByCodeIn(Set<Role.Code> codes);
}
