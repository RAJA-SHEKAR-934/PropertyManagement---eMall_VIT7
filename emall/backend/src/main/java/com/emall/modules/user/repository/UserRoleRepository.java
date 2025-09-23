package com.emall.modules.user.repository;

import com.emall.modules.user.entity.UserRole;
import com.emall.modules.user.entity.UserRoleId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRoleRepository extends JpaRepository<UserRole, UserRoleId> {
}
